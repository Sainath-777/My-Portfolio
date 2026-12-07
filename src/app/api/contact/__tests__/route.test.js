import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { contactEmail } from "../../../../lib/contact";

const { sendMail } = vi.hoisted(() => ({ sendMail: vi.fn() }));
vi.mock("nodemailer", () => ({
  default: { createTransport: vi.fn(() => ({ sendMail })) },
}));

import { POST } from "../route";

let requestCounter = 1;
function createMockRequest(body, headers = {}) {
  requestCounter += 1;
  const clientIp = headers["x-nf-client-connection-ip"] || `192.168.1.${requestCounter}`;
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-nf-client-connection-ip": clientIp,
      "user-agent": "Vitest-Test-Agent",
      ...headers,
    },
    body: JSON.stringify(body),
  });
}

describe("/api/contact route handler", () => {
  beforeEach(() => {
    vi.stubEnv("PORTFOLIO_NETLIFY", "true");
    vi.stubEnv("GMAIL_SMTP_USER", contactEmail);
    vi.stubEnv("GMAIL_APP_PASSWORD", "test-only-app-password");
    sendMail.mockReset().mockResolvedValue({ accepted: [contactEmail] });
  });

  afterEach(() => vi.unstubAllEnvs());

  describe("Validation", () => {
    it("should reject requests with missing or empty name", async () => {
      const req = createMockRequest({
        name: "",
        email: "client@example.com",
        message: "Hello this is a valid message.",
        formStartTime: Date.now() - 5000,
      });
      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.success).toBe(false);
      expect(data.error).toBe("Name is required.");
    });

    it("should reject invalid email formats", async () => {
      const req = createMockRequest({
        name: "Test Client",
        email: "not-an-email-at-all",
        message: "Hello this is a valid message.",
        formStartTime: Date.now() - 5000,
      });
      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.success).toBe(false);
      expect(data.error).toContain("valid email");
    });

    it("should reject messages that are too short", async () => {
      const req = createMockRequest({
        name: "Test Client",
        email: "client@example.com",
        message: "Hi",
        formStartTime: Date.now() - 5000,
      });
      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.success).toBe(false);
      expect(data.error).toContain("at least 5 characters");
    });

    it("should reject invalid phone numbers", async () => {
      const req = createMockRequest({
        name: "Test Client",
        email: "client@example.com",
        phone: "123",
        message: "Valid message content goes here.",
        formStartTime: Date.now() - 5000,
      });
      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.success).toBe(false);
      expect(data.error).toContain("valid phone number");
    });

    it("should reject excessively long names", async () => {
      const req = createMockRequest({
        name: "A".repeat(105),
        email: "client@example.com",
        message: "Valid message content goes here.",
        formStartTime: Date.now() - 5000,
      });
      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.success).toBe(false);
      expect(data.error).toContain("100 characters");
    });
  });

  describe("Honeypot anti-spam protection", () => {
    it("should silently return 200 without sending email if honeypot is filled", async () => {
      const req = createMockRequest({
        name: "Spam Bot",
        email: "bot@spam.com",
        message: "Promotional spam content here",
        honeypot: "spam_hidden_input_filled",
      });
      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.message).toBe("Message received.");
    });
  });

  describe("Rate limiting behavior", () => {
    it("should block rapid consecutive requests from the same IP with HTTP 429", async () => {
      const sharedIp = "172.16.55.77";
      const validPayload = {
        name: "Burst Test User",
        email: "burst@example.com",
        message: "First valid message submission payload.",
        formStartTime: Date.now() - 6000,
      };

      // Request 1: Succeeds and registers timestamp
      const req1 = createMockRequest(validPayload, { "x-nf-client-connection-ip": sharedIp });
      const res1 = await POST(req1);
      expect(res1.status).toBe(200);

      // Request 2: Immediate follow-up from same IP within burst window (< 15s)
      const req2 = createMockRequest(validPayload, { "x-nf-client-connection-ip": sharedIp });
      const res2 = await POST(req2);
      const data2 = await res2.json();

      expect(res2.status).toBe(429);
      expect(data2.success).toBe(false);
      expect(data2.retryAfter).toBeGreaterThan(0);
      expect(res2.headers.get("retry-after")).toBeTruthy();
    });

    it("uses the Netlify connection IP instead of client-supplied proxy headers", async () => {
      const trustedProxyIp = "10.0.0.99";
      const validPayload = {
        name: "Spoof Tester",
        email: "spoof@example.com",
        message: "Testing proxy IP rate limiting.",
        formStartTime: Date.now() - 6000,
      };

      const req1 = createMockRequest(validPayload, {
        "x-nf-client-connection-ip": trustedProxyIp,
        "x-forwarded-for": "198.51.100.1",
        "cf-connecting-ip": "198.51.100.1",
      });
      const res1 = await POST(req1);
      expect(res1.status).toBe(200);

      const req2 = createMockRequest(validPayload, {
        "x-nf-client-connection-ip": trustedProxyIp,
        "x-forwarded-for": "198.51.100.2",
        "cf-connecting-ip": "198.51.100.2",
      });
      const res2 = await POST(req2);
      expect(res2.status).toBe(429);
    });
  });

  describe("Delivery destination", () => {
    it("only sends to the portfolio address with the visitor set as Reply-To", async () => {
      const payloadWithOtherRecipient = {
        name: "Portfolio Visitor",
        email: "visitor@example.com",
        to: "someone-else@example.com",
        message: "Please review my project details.",
        formStartTime: Date.now() - 6000,
      };

      const req = createMockRequest(payloadWithOtherRecipient);
      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(sendMail).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
        to: contactEmail,
        replyTo: { address: "visitor@example.com", name: "Portfolio Visitor" },
      }));
    });
  });

  describe("Delivery failures", () => {
    const payload = { name: "Portfolio Visitor", email: "visitor@example.com", message: "I would like to discuss a role." };

    it("reports service unavailable when Gmail credentials are missing", async () => {
      vi.stubEnv("GMAIL_APP_PASSWORD", "");
      const response = await POST(createMockRequest(payload));
      expect(response.status).toBe(503);
      expect((await response.json()).success).toBe(false);
      expect(sendMail).not.toHaveBeenCalled();
    });

    it("returns failure when the SMTP server rejects delivery", async () => {
      sendMail.mockRejectedValueOnce({ code: "EAUTH" });
      const response = await POST(createMockRequest(payload));
      expect(response.status).toBe(502);
      expect((await response.json()).success).toBe(false);
    });
  });

  describe("Valid submission", () => {
    it("should accept valid inquiry and respond with success", async () => {
      const validPayload = {
        name: "Portfolio Visitor",
        email: "inquiry@example.com",
        phone: "+91 9876543210",
        service: "Web Development",
        subject: "Full Stack Inquiry",
        message: "We need a production Next.js application built with Tailwind CSS.",
        formStartTime: Date.now() - 10000,
      };

      const req = createMockRequest(validPayload);
      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.message).toContain("sent successfully");
    });
  });
});
