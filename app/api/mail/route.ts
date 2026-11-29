import nodemailer from "nodemailer";
import { smtpConfig } from "./smtp";

// Contact form endpoint: sends the message to SMTP_TO (defaults to SMTP_USER).
// The visitor's address is only used as Reply-To, so this can't be used as an open relay.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const smtp = smtpConfig();
  if (!smtp) {
    return Response.json({ error: "Email is not configured" }, { status: 503 });
  }

  const body: unknown = await request.json().catch(() => null);
  const { email, message } = (body ?? {}) as Record<string, unknown>;
  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !EMAIL_RE.test(email) ||
    typeof message !== "string" ||
    !message.trim() ||
    message.length > 5000
  ) {
    return Response.json({ error: "A valid email and message are required" }, { status: 400 });
  }

  const { from, to, ...transport } = smtp;
  try {
    await nodemailer.createTransport(transport).sendMail({
      from,
      to,
      replyTo: email,
      subject: `Message from ${email}`,
      text: message,
    });
  } catch {
    return Response.json({ error: "Could not send email" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
