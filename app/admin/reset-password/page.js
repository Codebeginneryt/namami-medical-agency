"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import Alert from "@/components/admin/Alert";
import { Loader, PageLoader } from "@/components/Loader";
import { ApiError, authApi } from "@/lib/api";

function ResetForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [token, setToken] = useState(searchParams.get("token") || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setInfo("");
    setBusy(true);
    try {
      await authApi.resetPassword(token.trim(), password);
      setInfo("Password reset. You can sign in now.");
      setTimeout(() => router.push("/admin/login"), 1200);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Reset failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-[radial-gradient(600px_280px_at_50%_0%,rgba(30,136,229,0.12),transparent_55%),linear-gradient(180deg,#eaf2f8_0%,#f6f9fc_100%)] px-4 py-10">
      <div className="w-full max-w-[440px]">
        <div className="mb-6 text-center">
          <div className="mb-5 inline-flex rounded-2xl bg-white px-3 py-2 shadow-sm">
            <Image
              src="/images/logo-h56.png"
              alt="Namami Medical Agency"
              width={140}
              height={48}
              className="h-10 w-auto"
              priority
            />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
            Security
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy">
            Reset password
          </h1>
          <p className="mt-2 text-sm text-muted">
            Paste the reset token and choose a new password.
          </p>
        </div>

        <form onSubmit={onSubmit} className="admin-panel space-y-4 !p-6 sm:!p-7">
          {error ? <Alert>{error}</Alert> : null}
          {info ? <Alert tone="success">{info}</Alert> : null}
          <label>
            <span className="admin-label">Reset token</span>
            <textarea
              required
              rows={3}
              className="admin-field"
              placeholder="Paste token here"
              value={token}
              onChange={(e) => setToken(e.target.value)}
            />
          </label>
          <label>
            <span className="admin-label">New password</span>
            <input
              type="password"
              required
              minLength={8}
              className="admin-field"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <button type="submit" className="btn btn-primary w-full !min-h-[44px]" disabled={busy}>
            {busy ? <Loader variant="button" label="Saving…" /> : "Reset password"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm">
          <Link href="/admin/login" className="font-semibold text-accent hover:underline">
            ← Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<PageLoader label="Loading…" />}>
      <ResetForm />
    </Suspense>
  );
}
