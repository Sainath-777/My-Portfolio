import { NextResponse } from "next/server";
import { contactEmail } from "../../../lib/contact";
import { getContactTransport } from "../../../lib/nodemailer";
import { profile } from "../../../lib/profile";
import { applyRateLimit, getRateLimitHeaders } from "../../../lib/rateLimit";

export const runtime = "nodejs";

const emailPattern = /^[^\s@<>,;:"\\]+@[a-z0-9.-]+\.[a-z0-9]+$/i;
const trimText = (value) => typeof value === "string" ? value.trim() : "";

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

  if (name.length < 2) return reject("Please provide a valid name (at least 2 characters).", 400);
  if (name.length > 100) return reject("Name cannot exceed 100 characters.", 400);
  if (email.length > 120 || !emailPattern.test(email)) return reject("Please provide a valid email address.", 400);
  if (message.length < 5) return reject("Please provide a message with at least 5 characters.", 400);
  if (message.length > 3000) return reject("Message cannot exceed 3000 characters.", 400);
  if (phone && (phone.length > 30 || phone.replace(/\D/g, "").length < 7)) {
    return reject("Please provide a valid phone number (at least 7 digits).", 400);
  }
  if (company.length > 100) return reject("Company name cannot exceed 100 characters.", 400);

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

  const subject = trimText(body.subject).replace(/[\r\n]+/g, " ").slice(0, 150) || "Portfolio inquiry";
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
