import nodemailer from "nodemailer";
import { contactEmail } from "./contact";

export function getContactTransport() {
  const user = process.env.GMAIL_SMTP_USER?.trim() || contactEmail;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!pass) return null;

  return {
    sender: user,
    transporter: nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    }),
  };
}
