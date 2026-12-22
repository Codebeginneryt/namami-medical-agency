"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import Alert from "@/components/admin/Alert";
import { useAuth } from "@/lib/auth-context";
import { ApiError, authApi } from "@/lib/api";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setInfo("");
    setBusy(true);
    try {
      if (mode === "forgot") {
        const res = await authApi.forgotPassword(email.trim().toLowerCase());
        let msg = res.message || "If that email exists, a reset link was sent.";
        if (res.devToken) {
          msg += ` Dev reset token: ${res.devToken}`;
        }
        setInfo(msg);
        return;
      }
      await login(email.trim().toLowerCase(), password);
      const next = searchParams.get("next") || "/admin";
      router.replace(next.startsWith("/admin") ? next : "/admin");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Login failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-4 py-10">
      <div className="mb-6 text-center">
        <Image
          src="/images/logo-h56.png"
          alt="Namami Medical Agency"
          width={160}
          height={56}
          className="mx-auto h-12 w-auto"
          priority
        />
        <p className="eyebrow mx-auto mt-5 justify-center">Owner access</p>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy">
          Admin sign in
        </h1>
        <p className="mt-1 text-sm text-muted">
          Manage inventory, categories, and stock for Namami Medical Agency.
        </p>
      </div>

      <form onSubmit={onSubmit} className="panel space-y-4">
        {error ? <Alert>{error}</Alert> : null}
        {info ? <Alert tone="info">{info}</Alert> : null}

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Email
          </span>
          <input
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-ink outline-none transition focus:border-accent focus:shadow-[0_0_0_4px_#e3f1fc]"
          />
        </label>

        {mode === "login" ? (
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
              Password
            </span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-line bg-white px-4 py-3 text-ink outline-none transition focus:border-accent focus:shadow-[0_0_0_4px_#e3f1fc]"
            />
          </label>
        ) : null}

        <button type="submit" className="btn btn-primary w-full" disabled={busy}>
          {busy
            ? "Please wait…"
            : mode === "forgot"
              ? "Send reset link"
              : "Sign in"}
        </button>

        <button
          type="button"
          className="w-full text-center text-sm font-semibold text-accent"
          onClick={() => {
            setMode(mode === "login" ? "forgot" : "login");
            setError("");
            setInfo("");
          }}
        >
          {mode === "login" ? "Forgot password?" : "Back to sign in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        <Link href="/" className="font-semibold text-accent hover:underline">
          Back to website
        </Link>
      </p>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-screen place-items-center text-muted">Loading…</div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
