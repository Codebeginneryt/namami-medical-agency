"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import Alert from "@/components/admin/Alert";
import { Loader, PageLoader } from "@/components/Loader";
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
    <div className="relative grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
      <div className="relative hidden overflow-hidden bg-navy-deep lg:flex lg:flex-col lg:justify-between lg:p-10 xl:p-14">
        <div className="absolute inset-0 bg-[radial-gradient(700px_420px_at_20%_10%,rgba(30,136,229,0.35),transparent_60%),radial-gradient(500px_360px_at_90%_80%,rgba(255,255,255,0.08),transparent_55%)]" />
        <div className="relative">
          <div className="inline-flex rounded-2xl bg-white px-3 py-2.5">
            <Image
              src="/images/logo-h56.png"
              alt="Namami Medical Agency"
              width={160}
              height={56}
              className="h-11 w-auto"
              priority
            />
          </div>
          <h1 className="mt-10 max-w-md font-display text-4xl font-bold leading-tight tracking-tight text-white">
            Inventory control for Namami Medical Agency
          </h1>
          <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-white/70">
            Manage products, item list pricing, stock history and team activity
            from one secure admin workspace.
          </p>
        </div>
        <div className="relative grid gap-3 sm:grid-cols-3">
          {["Products", "Item list", "Stock audit"].map((label) => (
            <div
              key={label}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/85 backdrop-blur"
            >
              {label}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center bg-[radial-gradient(600px_280px_at_80%_0%,rgba(30,136,229,0.12),transparent_55%),linear-gradient(180deg,#eaf2f8_0%,#f6f9fc_100%)] px-4 py-10 sm:px-6">
        <div className="w-full max-w-[420px]">
          <div className="mb-6 text-center lg:text-left">
            <div className="mb-5 inline-flex rounded-2xl bg-white px-3 py-2 shadow-sm lg:hidden">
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
              Owner access
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy">
              {mode === "forgot" ? "Reset access" : "Admin sign in"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {mode === "forgot"
                ? "Enter your admin email and we will send a reset link."
                : "Sign in to manage inventory for Namami Medical Agency."}
            </p>
          </div>

          <form onSubmit={onSubmit} className="admin-panel space-y-4 !p-6 sm:!p-7">
            {error ? <Alert>{error}</Alert> : null}
            {info ? <Alert tone="info">{info}</Alert> : null}

            <label className="block">
              <span className="admin-label">Email</span>
              <input
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="admin-field"
                placeholder="you@example.com"
              />
            </label>

            {mode === "login" ? (
              <label className="block">
                <span className="admin-label">Password</span>
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="admin-field"
                  placeholder="••••••••"
                />
              </label>
            ) : null}

            <button type="submit" className="btn btn-primary w-full !min-h-[44px]" disabled={busy}>
              {busy ? (
                <Loader variant="button" label="Please wait…" />
              ) : mode === "forgot" ? (
                "Send reset link"
              ) : (
                "Sign in"
              )}
            </button>

            <button
              type="button"
              className="w-full text-center text-sm font-semibold text-accent hover:underline"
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
              ← Back to website
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<PageLoader label="Loading login…" />}>
      <LoginForm />
    </Suspense>
  );
}
