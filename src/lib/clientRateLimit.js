const STORAGE_KEY = "am_form_submissions";
const COOLDOWN_SECONDS = 15;
const HOURLY_LIMIT = 5;

/**
 * Checks if the browser client is currently rate-limited before making a network request.
 * @returns {{ allowed: boolean, remainingSeconds: number, isHourlyLimit: boolean }}
 */
export function checkClientRateLimit() {
  if (typeof window === "undefined") {
    return { allowed: true, remainingSeconds: 0, isHourlyLimit: false };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { allowed: true, remainingSeconds: 0, isHourlyLimit: false };

    const records = JSON.parse(raw);
    if (!Array.isArray(records)) {
      return { allowed: true, remainingSeconds: 0, isHourlyLimit: false };
    }

    const now = Date.now();
    const oneHourAgo = now - 60 * 60 * 1000;
    const valid = records.filter((ts) => typeof ts === "number" && ts > oneHourAgo);

    // 1. Cooldown check (minimum 15s between submissions)
    if (valid.length > 0) {
      const last = valid[valid.length - 1];
      const elapsed = Math.floor((now - last) / 1000);
      if (elapsed < COOLDOWN_SECONDS) {
        return {
          allowed: false,
          remainingSeconds: COOLDOWN_SECONDS - elapsed,
          isHourlyLimit: false
        };
      }
    }

    // 2. Hourly check
    if (valid.length >= HOURLY_LIMIT) {
      const oldest = valid[0];
      const resetSeconds = Math.ceil((oldest + 60 * 60 * 1000 - now) / 1000);
      return {
        allowed: false,
        remainingSeconds: Math.max(1, resetSeconds),
        isHourlyLimit: true
      };
    }

    return { allowed: true, remainingSeconds: 0, isHourlyLimit: false };
  } catch {
    return { allowed: true, remainingSeconds: 0, isHourlyLimit: false };
  }
}

/**
 * Records a successful submission in localStorage
 */
export function recordClientSubmission() {
  if (typeof window === "undefined") return;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const records = raw ? JSON.parse(raw) : [];
    const now = Date.now();
    const oneHourAgo = now - 60 * 60 * 1000;

    const updated = (Array.isArray(records) ? records : [])
      .filter((ts) => typeof ts === "number" && ts > oneHourAgo);

    updated.push(now);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota or access issues
  }
}
