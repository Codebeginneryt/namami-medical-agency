"use client";

import { useState } from "react";
import { IconMail } from "@/components/Icons";
import { Loader } from "@/components/Loader";
import { siteConfig } from "@/data/site";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    setSuccessMsg("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      let json = {};
      try {
        json = await res.json();
      } catch {
        json = {};
      }

      if (!res.ok) {
        throw new Error(json.error || "Something went wrong");
      }

      setStatus("success");
      setSuccessMsg(
        json.message ||
          "Enquiry sent successfully. Please check your email for confirmation."
      );
      form.reset();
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
        Submit this form and we will email {siteConfig.name}. You will also get
        a confirmation email. For urgent stock, use WhatsApp.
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
        Email
        <input
          name="email"
          type="email"
          required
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
          {successMsg}
        </div>
      ) : null}
      {status === "error" ? (
        <div className="rounded-xl border border-[#f0c2c2] bg-[#fdeeee] px-4 py-3 text-[#9b2c2c]">
          {error}{" "}
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            WhatsApp us
          </a>
        </div>
      ) : null}

      <button type="submit" className="btn btn-primary" disabled={status === "loading"}>
        {status === "loading" ? (
          <Loader variant="button" label="Sending…" />
        ) : (
          <>
            <IconMail size={15} />
            Send enquiry
          </>
        )}
      </button>
    </form>
  );
}
