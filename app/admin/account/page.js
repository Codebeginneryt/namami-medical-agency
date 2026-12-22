"use client";

import { useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Alert from "@/components/admin/Alert";
import { useAuth } from "@/lib/auth-context";
import { ApiError, authApi } from "@/lib/api";

export default function AccountPage() {
  const { admin } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setInfo("");
    if (newPassword !== confirm) {
      setError("New passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      await authApi.changePassword(currentPassword, newPassword);
      setInfo("Password updated.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirm("");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not change password");
    } finally {
      setBusy(false);
    }
  }

  const fieldClass =
    "w-full rounded-xl border border-line px-3.5 py-2.5 outline-none focus:border-accent";

  return (
    <div>
      <AdminPageHeader
        title="Account"
        description="Your admin profile and password."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="panel">
          <h2 className="font-display text-lg font-bold text-navy">Profile</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-muted">Name</dt>
              <dd className="font-semibold text-navy">{admin?.name}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-muted">Email</dt>
              <dd className="font-semibold text-navy">{admin?.email}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-muted">Role</dt>
              <dd className="font-semibold text-navy">{admin?.role}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={onSubmit} className="panel space-y-3">
          <h2 className="font-display text-lg font-bold text-navy">Change password</h2>
          {error ? <Alert>{error}</Alert> : null}
          {info ? <Alert tone="success">{info}</Alert> : null}
          <input
            type="password"
            required
            className={fieldClass}
            placeholder="Current password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
          <input
            type="password"
            required
            minLength={8}
            className={fieldClass}
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <input
            type="password"
            required
            minLength={8}
            className={fieldClass}
            placeholder="Confirm new password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? "Saving…" : "Update password"}
          </button>
        </form>
      </div>
    </div>
  );
}
