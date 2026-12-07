import { NextResponse } from "next/server";
import { contactEmail } from "../../../lib/contact";
import { getContactTransport } from "../../../lib/nodemailer";
import { profile } from "../../../lib/profile";
import { applyRateLimit, getRateLimitHeaders } from "../../../lib/rateLimit";
import { CONTACT_LIMITS, trimText, validateContactForm } from "../../../lib/validation";

export const runtime = "nodejs";

function reject(error, status, headers) {
  return NextResponse.json({ success: false, error }, { status, headers });
}

export async function POST(request) {
  if (request.headers.get("content-type")?.split(";")[0]?.trim() !== "application/json") {
    return reject("Submit the form as JSON.", 415);
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return reject("Could not read the message. Please try again.", 400);
  }

  if (trimText(body.honeypot)) {
    return NextResponse.json({ success: true, message: "Message received." });
  }

  const name = trimText(body.name);
  const email = trimText(body.email);
  const message = trimText(body.message);
  const phone = trimText(body.phone);
  const company = trimText(body.company);

  const validation = validateContactForm({ name, email, message, phone, company });
  if (!validation.isValid) return reject(Object.values(validation.errors)[0], 400);

  const transport = getContactTransport();
  if (!transport) {
    return reject("Email delivery is unavailable right now. You can copy the email address on this page to reach me.", 503);
  }

  const limit = applyRateLimit(request, body);
  const headers = getRateLimitHeaders(limit);
  if (!limit.allowed) {
    return NextResponse.json({
      success: false,
      error: "Please wait before sending another message.",
      retryAfter: limit.retryAfter,
    }, { status: 429, headers });
  }

  const subject = trimText(body.subject).replace(/[\r\n]+/g, " ").slice(0, CONTACT_LIMITS.subject.max) || "Portfolio inquiry";
  const details = ["Name: " + name, "Email: " + email];
  if (phone) details.push("Phone: " + phone);
  if (company) details.push("Company: " + company);

  try {
    const result = await transport.transporter.sendMail({
      from: { name: profile.name + " Portfolio", address: transport.sender },
      to: contactEmail,
      replyTo: { address: email, name },
      subject: "[Portfolio] " + subject,
      text: [...details, "", message].join("\n"),
    });

    if (!result.accepted?.length) {
      return reject("The mail server didn’t accept the message. Please try again or email me directly.", 502, headers);
    }
    return NextResponse.json({ success: true, message: "Your message was sent successfully." }, { headers });
  } catch (error) {
    console.error("Contact email delivery failed.", error?.code || "UNKNOWN");
    return reject("Your message couldn’t be sent. Please try again or copy the email address to reach me.", 502, headers);
  }
}
