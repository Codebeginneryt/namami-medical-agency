import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mailer";
import {
  ownerEnquiryEmail,
  userConfirmationEmail,
} from "@/lib/email-templates";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function publicEmailError(err) {
  const msg = String(err?.message || "");
  const code = err?.code;

  if (code === "EMAIL_CONFIG") {
    return "Email env is incomplete. Set GMAIL_USER and GMAIL_APP_PASSWORD in .env, then restart npm run dev.";
  }

  // Gmail rejected username/password (wrong App Password, or mismatch with GMAIL_USER)
  if (
    code === "EAUTH" ||
    msg.toLowerCase().includes("invalid login") ||
    msg.includes("BadCredentials")
  ) {
    return "Gmail rejected the login. GMAIL_USER must be the same Google account that created the App Password, and GMAIL_APP_PASSWORD must be a fresh 16-character App Password (not the normal Gmail password). Update .env and restart the server.";
  }

  return "Failed to send enquiry. Please try again or WhatsApp us.";
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const phone = String(body?.phone || "").trim();
    const email = String(body?.email || "").trim().toLowerCase();
    const role = String(body?.role || "").trim();
    const message = String(body?.message || "").trim();

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { error: "Name, phone, email and message are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    const payload = { name, phone, email, role, message };
    const ownerMail = ownerEnquiryEmail(payload);
    const userMail = userConfirmationEmail(payload);
    const ownerTo = (process.env.OWNER_EMAIL || process.env.GMAIL_USER || "").trim();

    await Promise.all([
      sendMail({
        to: ownerTo,
        subject: ownerMail.subject,
        html: ownerMail.html,
        text: ownerMail.text,
        replyTo: email,
      }),
      sendMail({
        to: email,
        subject: userMail.subject,
        html: userMail.html,
        text: userMail.text,
      }),
    ]);

    return NextResponse.json({
      ok: true,
      message:
        "Enquiry sent successfully. Please check your email for confirmation.",
    });
  } catch (err) {
    console.error("Contact API error:", {
      code: err?.code,
      responseCode: err?.responseCode,
      message: err?.message,
    });
    return NextResponse.json({ error: publicEmailError(err) }, { status: 500 });
  }
}
