import crypto from "crypto";

/**
 * In-memory sliding-window rate limit store.
 * Tracks submission timestamps per IP and per browser fingerprint.
 */
class RateLimitStore {
  constructor() {
    this.hits = new Map();
    this.lastCleanup = Date.now();
  }

  // Periodic lazy cleanup of expired records (every 10 minutes)
  cleanup() {
    const now = Date.now();
    if (now - this.lastCleanup < 10 * 60 * 1000) return;
    this.lastCleanup = now;

    const oneDayAgo = now - 24 * 60 * 60 * 1000;
    for (const [key, records] of this.hits.entries()) {
      const valid = records.filter((ts) => ts > oneDayAgo);
      if (valid.length === 0) {
        this.hits.delete(key);
      } else {
        this.hits.set(key, valid);
      }
    }
  }

  /**
   * Check rate limit for a key
   * @param {string} key - Identifier (e.g., ip or fingerprint)
   * @param {object} limits - Configured thresholds
   * @returns {{ allowed: boolean, retryAfter: number, remaining: number, resetTime: number, reason?: string }}
   */
  check(key, limits = {}) {
    this.cleanup();
    const now = Date.now();

    const {
      burstIntervalMs = 15 * 1000,      // Minimum 15 seconds between consecutive requests
      shortWindowMs = 5 * 60 * 1000,    // 5 minutes
      shortLimit = 3,                   // Max 3 per 5 minutes
      hourlyWindowMs = 60 * 60 * 1000,  // 1 hour
      hourlyLimit = 8,                  // Max 8 per hour
      dailyWindowMs = 24 * 60 * 60 * 1000, // 24 hours
      dailyLimit = 20                   // Max 20 per day
    } = limits;

    const timestamps = this.hits.get(key) || [];
    const validTimestamps = timestamps.filter((ts) => ts > now - dailyWindowMs);

    // 1. Burst Limit Check (Anti-hammering / double-click script protection)
    if (validTimestamps.length > 0) {
      const lastHit = validTimestamps[validTimestamps.length - 1];
      const timeSinceLast = now - lastHit;
      if (timeSinceLast < burstIntervalMs) {
        const retryAfter = Math.ceil((burstIntervalMs - timeSinceLast) / 1000);
        return {
          allowed: false,
          reason: "burst",
          retryAfter: Math.max(1, retryAfter),
          remaining: 0,
          resetTime: Math.ceil((lastHit + burstIntervalMs) / 1000)
        };
      }
    }

    // 2. Short-window Limit Check (5 minutes)
    const shortHits = validTimestamps.filter((ts) => ts > now - shortWindowMs);
    if (shortHits.length >= shortLimit) {
      const oldestInWindow = shortHits[0];
      const retryAfter = Math.ceil((oldestInWindow + shortWindowMs - now) / 1000);
      return {
        allowed: false,
        reason: "short_window",
        retryAfter: Math.max(1, retryAfter),
        remaining: 0,
        resetTime: Math.ceil((oldestInWindow + shortWindowMs) / 1000)
      };
    }

    // 3. Hourly Limit Check
    const hourlyHits = validTimestamps.filter((ts) => ts > now - hourlyWindowMs);
    if (hourlyHits.length >= hourlyLimit) {
      const oldestInHour = hourlyHits[0];
      const retryAfter = Math.ceil((oldestInHour + hourlyWindowMs - now) / 1000);
      return {
        allowed: false,
        reason: "hourly",
        retryAfter: Math.max(1, retryAfter),
        remaining: 0,
        resetTime: Math.ceil((oldestInHour + hourlyWindowMs) / 1000)
      };
    }

    // 4. Daily Limit Check
    if (validTimestamps.length >= dailyLimit) {
      const oldestInDay = validTimestamps[0];
      const retryAfter = Math.ceil((oldestInDay + dailyWindowMs - now) / 1000);
      return {
        allowed: false,
        reason: "daily",
        retryAfter: Math.max(1, retryAfter),
        remaining: 0,
        resetTime: Math.ceil((oldestInDay + dailyWindowMs) / 1000)
      };
    }

    // Record this hit
    validTimestamps.push(now);
    this.hits.set(key, validTimestamps);

    return {
      allowed: true,
      retryAfter: 0,
      remaining: Math.max(0, hourlyLimit - hourlyHits.length - 1),
      resetTime: Math.ceil((now + hourlyWindowMs) / 1000)
    };
  }
}

// Global singleton rate limiter in memory
const globalStore = new RateLimitStore();

/**
 * Extracts client IP securely from headers or fallback
 */
export function getClientIp(request) {
  const headers = request.headers;

  // Cloudflare
  const cfIp = headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();

  // Standard proxy headers
  const realIp = headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  // Forwarded For (take the right-most client IP appended by closest trusted proxy)
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const parts = forwardedFor.split(",").map((p) => p.trim()).filter(Boolean);
    const clientIp = parts[parts.length - 1];
    if (clientIp) return clientIp;
  }

  const clientIpHeader = headers.get("x-client-ip");
  if (clientIpHeader) return clientIpHeader.trim();

  return "127.0.0.1";
}

/**
 * Generates an anonymized device & browser fingerprint hash
 */
export function getBrowserFingerprint(request, ip) {
  const userAgent = request.headers.get("user-agent") || "unknown-agent";
  const acceptLang = request.headers.get("accept-language") || "unknown-lang";
  const raw = `${ip}::${userAgent}::${acceptLang}`;
  return crypto.createHash("sha256").update(raw).digest("hex").slice(0, 32);
}

/**
 * Validates submission speed to detect automated bot scripts
 * Form must take at least 2.5 seconds to fill out legitimately.
 */
export function checkSubmissionSpeed(formStartTime) {
  if (!formStartTime) return { isBot: false };
  const startTime = Number(formStartTime);
  if (isNaN(startTime)) return { isBot: false };

  const elapsedMs = Date.now() - startTime;
  // If filled in less than 2000 milliseconds, it is almost certainly automated
  if (elapsedMs < 2000) {
    return {
      isBot: true,
      elapsedMs
    };
  }

  return { isBot: false, elapsedMs };
}

/**
 * Applies multi-tier rate limiting for an incoming contact form request
 */
export function applyRateLimit(request, body = {}) {
  const ip = getClientIp(request);
  const fingerprint = getBrowserFingerprint(request, ip);

  // 1. Bot speed check
  if (body.formStartTime) {
    const speedCheck = checkSubmissionSpeed(body.formStartTime);
    if (speedCheck.isBot) {
      return {
        allowed: false,
        reason: "bot_speed",
        retryAfter: 15,
        remaining: 0,
        ip,
        fingerprint
      };
    }
  }

  // 2. IP-based rate limit check
  const ipCheck = globalStore.check(`ip:${ip}`);
  if (!ipCheck.allowed) {
    return {
      ...ipCheck,
      ip,
      fingerprint
    };
  }

  // 3. Browser-fingerprint rate limit check
  const fpCheck = globalStore.check(`fp:${fingerprint}`);
  if (!fpCheck.allowed) {
    return {
      ...fpCheck,
      ip,
      fingerprint
    };
  }

  return {
    allowed: true,
    remaining: Math.min(ipCheck.remaining, fpCheck.remaining),
    resetTime: ipCheck.resetTime,
    retryAfter: 0,
    ip,
    fingerprint
  };
}

/**
 * Standard HTTP headers for rate limit feedback
 */
export function getRateLimitHeaders(result) {
  const headers = new Headers();
  headers.set("X-RateLimit-Limit", "8");
  headers.set("X-RateLimit-Remaining", String(result.remaining ?? 0));
  headers.set("X-RateLimit-Reset", String(result.resetTime ?? Math.ceil(Date.now() / 1000) + 3600));

  if (!result.allowed && result.retryAfter) {
    headers.set("Retry-After", String(result.retryAfter));
  }

  return headers;
}
