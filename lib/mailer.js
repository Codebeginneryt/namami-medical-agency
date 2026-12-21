import nodemailer from "nodemailer";

function getGmailAuth() {
  const user = String(process.env.GMAIL_USER || "").trim();
  const pass = String(process.env.GMAIL_APP_PASSWORD || "")
    .trim()
    .replace(/\s+/g, "");

  if (!user || !pass) {
    const err = new Error(
      "Missing GMAIL_USER or GMAIL_APP_PASSWORD in environment."
    );
    err.code = "EMAIL_CONFIG";
    throw err;
  }

  if (pass === "xxxxxxxxxxxxxxxx" || /^x{4,}/i.test(pass)) {
    const err = new Error(
      "GMAIL_APP_PASSWORD is still the example placeholder."
    );
    err.code = "EMAIL_CONFIG";
    throw err;
  }

  return { user, pass };
}

export function createTransporter() {
  const { user, pass } = getGmailAuth();

  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });
}

export async function sendMail({ to, subject, html, text, replyTo }) {
  const transporter = createTransporter();
  const fromName = (process.env.MAIL_FROM_NAME || "Namami Medical Agency").trim();
  const fromEmail = getGmailAuth().user;

  return transporter.sendMail({
    from: `"${fromName}" <${fromEmail}>`,
    to,
    subject,
    html,
    text,
    replyTo: replyTo || undefined,
  });
}
