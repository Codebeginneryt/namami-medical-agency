"use client";

import { useState } from "react";
import { IconWhatsApp } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong");

      setStatus("success");
      form.reset();

      if (json.whatsappUrl) {
        window.open(json.whatsappUrl, "_blank", "noopener,noreferrer");
      }
    } catch (err) {
      setStatus("error");
      setError(err.message || "Failed to send. Please try WhatsApp.");
    }
  }

  const fieldClass =
    "rounded-xl border border-line bg-white px-3.5 py-3 outline-none transition focus:border-accent focus:shadow-[0_0_0_4px_#e3f1fc]";

  return (
    <form className="panel grid gap-4" onSubmit={onSubmit}>
      <h3 className="m-0 font-display text-lg text-navy">Send a wholesale enquiry</h3>
      <p className="m-0 text-sm text-muted">
        We open WhatsApp with your message ready for {siteConfig.name} — fastest
        way to confirm stock.
      </p>

      <label className="grid gap-1.5 text-sm font-semibold text-navy">
        Your name
        <input name="name" required autoComplete="name" placeholder="Full name" className={fieldClass} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-navy">
        Phone
        <input
          name="phone"
          required
          autoComplete="tel"
          placeholder="10-digit mobile"
          pattern="[0-9+\s-]{10,15}"
          className={fieldClass}
        />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-navy">
        Email (optional)
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className={fieldClass}
        />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-navy">
        I am a
        <select name="role" defaultValue="chemist" className={fieldClass}>
          <option value="chemist">Chemist / Retailer</option>
          <option value="clinic">Clinic / Hospital</option>
          <option value="doctor">Doctor</option>
          <option value="other">Other</option>
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-navy">
        Message
        <textarea
          name="message"
          required
          placeholder="Products you need, quantity, or any question…"
          className={`${fieldClass} min-h-[140px] resize-y`}
        />
      </label>

      {status === "success" ? (
        <div className="rounded-xl border border-[#b7e0c8] bg-[#e7f6ef] px-4 py-3 text-[#1d6b3a]">
          Enquiry prepared. WhatsApp should open — if not, use the floating
          WhatsApp button.
        </div>
      ) : null}
      {status === "error" ? (
        <div className="rounded-xl border border-[#f0c2c2] bg-[#fdeeee] px-4 py-3 text-[#9b2c2c]">
          {error}
        </div>
      ) : null}

      <button type="submit" className="btn btn-primary" disabled={status === "loading"}>
        {status === "loading" ? (
          "Preparing…"
        ) : (
          <>
            <IconWhatsApp size={15} />
            Send via WhatsApp
          </>
        )}
      </button>
    </form>
  );
}
