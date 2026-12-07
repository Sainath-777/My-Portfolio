import { contactEmail } from "./contact";
import { profile } from "./profile";

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Generates an executive-styled admin notification email
 */
export function generateAdminNotificationEmail({
  name,
  email,
  phone,
  service,
  subject,
  message,
  plan,
  company,
  submittedAt
}) {
  const safeName = escapeHtml(name || "Anonymous Client");
  const safeEmail = escapeHtml(email || "Not provided");
  const safePhone = escapeHtml(phone || "Not provided");
  const safeService = escapeHtml(service || "General Inquiry");
  const safeSubject = escapeHtml(subject || `${safeService} Inquiry`);
  const safeMessage = escapeHtml(message || "No message body provided.").replace(/\n/g, "<br/>");
  const safePlan = plan ? escapeHtml(plan) : null;
  const safeCompany = company ? escapeHtml(company) : null;
  const timestamp = submittedAt || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

  const rawPhone = phone ? phone.replace(/[^0-9+]/g, "") : "";
  const whatsappUrl = rawPhone
    ? `https://wa.me/${rawPhone.replace(/\+/g, "")}?text=${encodeURIComponent(`Hello ${name}, thank you for contacting me through my portfolio.`)}`
    : null;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeSubject}</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #FAF6F0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      color: #021C49;
      -webkit-font-smoothing: antialiased;
    }
    .wrapper {
      width: 100%;
      background-color: #FAF6F0;
      padding: 36px 16px;
      box-sizing: border-box;
    }
    .card {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 12px 30px -6px rgba(2, 28, 73, 0.08), 0 4px 12px -2px rgba(2, 28, 73, 0.04);
      border: 1px solid rgba(212, 185, 140, 0.35);
    }
    .header {
      background: #021C49;
      border-top: 4px solid #D4B98C;
      padding: 32px 28px;
      color: #FAF6F0;
      text-align: left;
    }
    .brand {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: #D4B98C;
      margin-bottom: 8px;
    }
    .title {
      font-size: 22px;
      font-weight: 800;
      line-height: 1.3;
      margin: 0;
      color: #FAF6F0;
    }
    .badge {
      display: inline-block;
      margin-top: 14px;
      padding: 4px 12px;
      border-radius: 9999px;
      background: rgba(212, 185, 140, 0.16);
      border: 1px solid rgba(212, 185, 140, 0.4);
      font-size: 12px;
      font-weight: 600;
      color: #FAF6F0;
    }
    .content {
      padding: 28px;
    }
    .info-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 24px;
    }
    .info-table td {
      padding: 11px 12px;
      font-size: 14px;
      border-bottom: 1px solid #F3E8DC;
    }
    .info-label {
      font-weight: 600;
      color: #5A6D88;
      width: 34%;
    }
    .info-value {
      color: #021C49;
      font-weight: 600;
    }
    .message-box {
      background-color: #FAF6F0;
      border-left: 4px solid #D4B98C;
      border-radius: 10px;
      padding: 20px;
      margin: 20px 0 28px 0;
      border-top: 1px solid rgba(212, 185, 140, 0.2);
      border-right: 1px solid rgba(212, 185, 140, 0.2);
      border-bottom: 1px solid rgba(212, 185, 140, 0.2);
    }
    .message-title {
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      color: #B99A68;
      margin-bottom: 8px;
    }
    .message-body {
      font-size: 14px;
      line-height: 1.65;
      color: #021C49;
      margin: 0;
    }
    .cta-container {
      margin-top: 24px;
    }
    .btn {
      display: inline-block;
      padding: 12px 24px;
      border-radius: 9999px;
      text-decoration: none;
      font-size: 13px;
      font-weight: 700;
      text-align: center;
      margin-right: 8px;
      margin-bottom: 8px;
    }
    .btn-primary {
      background-color: #021C49;
      color: #F3E8DC !important;
      border: 1px solid #D4B98C;
    }
    .btn-whatsapp {
      background-color: #10B981;
      color: #ffffff !important;
    }
    .footer {
      background-color: #FAF6F0;
      padding: 22px 28px;
      border-top: 1px solid #F3E8DC;
      font-size: 12px;
      color: #7A8699;
      text-align: center;
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="card">
      <div class="header">
        <div class="brand">${escapeHtml(profile.name.toUpperCase())} • PORTFOLIO INQUIRY</div>
        <h1 class="title">${safeSubject}</h1>
        <div class="badge">Category: ${safeService}</div>
      </div>

      <div class="content">
        <table class="info-table">
          <tr>
            <td class="info-label">Client Name</td>
            <td class="info-value"><strong>${safeName}</strong></td>
          </tr>
          <tr>
            <td class="info-label">Email Address</td>
            <td class="info-value"><a href="mailto:${safeEmail}" style="color: #021C49; font-weight: 700; text-decoration: none;">${safeEmail}</a></td>
          </tr>
          ${phone ? `
          <tr>
            <td class="info-label">Phone / WhatsApp</td>
            <td class="info-value"><a href="tel:${safePhone}" style="color: #021C49; font-weight: 700; text-decoration: none;">${safePhone}</a></td>
          </tr>
          ` : ""}
          ${safeCompany ? `
          <tr>
            <td class="info-label">Company / Organization</td>
            <td class="info-value">${safeCompany}</td>
          </tr>
          ` : ""}
          ${safePlan ? `
          <tr>
            <td class="info-label">Requested Tier</td>
            <td class="info-value"><span style="background: rgba(212, 185, 140, 0.25); color: #021C49; padding: 3px 10px; border-radius: 6px; font-weight: 700; border: 1px solid #D4B98C;">${safePlan}</span></td>
          </tr>
          ` : ""}
          <tr>
            <td class="info-label">Submission Timestamp</td>
            <td class="info-value">${timestamp} (IST)</td>
          </tr>
        </table>

        <div class="message-box">
          <div class="message-title">Client Message</div>
          <p class="message-body">${safeMessage}</p>
        </div>

        <div class="cta-container">
          <a href="mailto:${safeEmail}?subject=Re: ${encodeURIComponent(safeSubject)}" class="btn btn-primary">
            Reply to ${safeName}
          </a>
          ${whatsappUrl ? `
          <a href="${whatsappUrl}" target="_blank" class="btn btn-whatsapp">
            Chat on WhatsApp
          </a>
          ` : ""}
        </div>
      </div>

      <div class="footer">
        Sent from ${escapeHtml(profile.name)}’s portfolio.<br/>
        © ${new Date().getFullYear()} ${escapeHtml(profile.name)}.
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();
}

/**
 * Generates an automatic courtesy confirmation sent to the inquiring client
 */
export function generateClientAutoReplyEmail({ name, service }) {
  const safeName = escapeHtml(name || "Friend");
  const safeService = escapeHtml(service || "your inquiry");

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank you for reaching out!</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #FAF6F0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      color: #021C49;
    }
    .wrapper {
      padding: 36px 16px;
      max-width: 600px;
      margin: 0 auto;
    }
    .card {
      background: #ffffff;
      border-radius: 20px;
      border: 1px solid rgba(212, 185, 140, 0.35);
      overflow: hidden;
      box-shadow: 0 10px 25px -5px rgba(2, 28, 73, 0.06);
    }
    .header {
      background: #021C49;
      border-top: 4px solid #D4B98C;
      padding: 32px 26px;
      color: #FAF6F0;
      text-align: center;
    }
    .brand {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: #D4B98C;
      margin-bottom: 6px;
    }
    .title {
      font-size: 22px;
      font-weight: 800;
      margin: 0;
      color: #FAF6F0;
    }
    .body {
      padding: 32px 26px;
      font-size: 14.5px;
      line-height: 1.65;
      color: #021C49;
    }
    .highlight-card {
      background: #FAF6F0;
      border-radius: 12px;
      padding: 18px 20px;
      margin: 22px 0;
      border-left: 4px solid #D4B98C;
      border-top: 1px solid rgba(212, 185, 140, 0.2);
      border-right: 1px solid rgba(212, 185, 140, 0.2);
      border-bottom: 1px solid rgba(212, 185, 140, 0.2);
      font-size: 13.5px;
    }
    .btn-whatsapp {
      display: inline-block;
      background-color: #10B981;
      color: #ffffff !important;
      padding: 12px 26px;
      text-decoration: none;
      border-radius: 9999px;
      font-weight: 700;
      font-size: 13px;
    }
    .signature {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #F3E8DC;
    }
    .footer {
      background: #FAF6F0;
      padding: 18px 24px;
      text-align: center;
      font-size: 12px;
      color: #7A8699;
      border-top: 1px solid #F3E8DC;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="card">
      <div class="header">
        <div class="brand">${escapeHtml(profile.name.toUpperCase())} • PORTFOLIO</div>
        <h1 class="title">Message Received</h1>
      </div>
      <div class="body">
        <p>Hi <strong>${safeName}</strong>,</p>
        <p>Thank you for getting in touch regarding <strong>${safeService}</strong>. I have successfully received your project details and will review them carefully.</p>

        <div class="highlight-card">
          <strong style="color: #021C49;">Response Window:</strong> I typically reply within <strong>12 to 24 hours</strong> with technical feedback, scope review, or an initial project estimate.
        </div>

        <div class="signature">
          Warm regards,<br/>
          <strong style="font-size: 15px; color: #021C49;">${escapeHtml(profile.name)}</strong><br/>
          <span style="font-size: 12.5px; color: #5A6D88;">AI/ML Engineer</span><br/>
          <a href="mailto:${escapeHtml(contactEmail)}" style="font-size: 12.5px; color: #B99A68; font-weight: 600; text-decoration: none;">${escapeHtml(contactEmail)}</a>
        </div>
      </div>
      <div class="footer">
        © ${new Date().getFullYear()} ${escapeHtml(profile.name)} • Portfolio Inquiry
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();
}
