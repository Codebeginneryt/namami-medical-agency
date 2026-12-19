import { NextResponse } from "next/server";
import { siteConfig } from "@/data/site";

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const role = String(body.role || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "Name, phone and message are required." },
        { status: 400 }
      );
    }

    const text = [
      `Hello Namami Medical Agency,`,
      ``,
      `New website enquiry:`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      role ? `Type: ${role}` : null,
      ``,
      `Message:`,
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `https://wa.me/${siteConfig.phoneRaw}?text=${encodeURIComponent(
      text
    )}`;

    return NextResponse.json({ ok: true, whatsappUrl });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
