"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import Alert from "@/components/admin/Alert";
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
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-4 py-10">
      <h1 className="font-display text-2xl font-bold text-navy">Reset password</h1>
      <p className="mt-1 text-sm text-muted">Paste the reset token and choose a new password.</p>
      <form onSubmit={onSubmit} className="panel mt-6 space-y-4">
        {error ? <Alert>{error}</Alert> : null}
        {info ? <Alert tone="success">{info}</Alert> : null}
        <textarea
          required
          rows={3}
          className="w-full rounded-xl border border-line px-3.5 py-2.5 outline-none focus:border-accent"
          placeholder="Reset token"
          value={token}
          onChange={(e) => setToken(e.target.value)}
        />
        <input
          type="password"
          required
          minLength={8}
          className="w-full rounded-xl border border-line px-3.5 py-2.5 outline-none focus:border-accent"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="btn btn-primary w-full" disabled={busy}>
          {busy ? "Saving…" : "Reset password"}
        </button>
      </form>
      <p className="mt-4 text-center text-sm">
        <Link href="/admin/login" className="font-semibold text-accent">
          Back to login
        </Link>
      </p>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center">Loading…</div>}>
      <ResetForm />
    </Suspense>
  );
}
