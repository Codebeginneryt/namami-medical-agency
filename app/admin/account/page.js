"use client";

import { useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Alert from "@/components/admin/Alert";
import { Loader } from "@/components/Loader";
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

  return (
    <div>
      <AdminPageHeader
        eyebrow="Settings"
        title="Account"
        description="Your admin profile and password."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="admin-panel">
          <h2 className="font-display text-lg font-bold text-navy">Profile</h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div className="rounded-xl border border-line bg-[#f8fbfe] px-4 py-3">
              <dt className="admin-label !mb-1">Name</dt>
              <dd className="font-semibold text-navy">{admin?.name}</dd>
            </div>
            <div className="rounded-xl border border-line bg-[#f8fbfe] px-4 py-3">
              <dt className="admin-label !mb-1">Email</dt>
              <dd className="font-semibold text-navy">{admin?.email}</dd>
            </div>
            <div className="rounded-xl border border-line bg-[#f8fbfe] px-4 py-3">
              <dt className="admin-label !mb-1">Role</dt>
              <dd>
                <span className="admin-badge admin-badge-ok">{admin?.role}</span>
              </dd>
            </div>
          </dl>
        </div>

        <form onSubmit={onSubmit} className="admin-panel space-y-3.5">
          <h2 className="font-display text-lg font-bold text-navy">Change password</h2>
          {error ? <Alert>{error}</Alert> : null}
          {info ? <Alert tone="success">{info}</Alert> : null}
          <label>
            <span className="admin-label">Current password</span>
            <input
              type="password"
              required
              className="admin-field"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          </label>
          <label>
            <span className="admin-label">New password</span>
            <input
              type="password"
              required
              minLength={8}
              className="admin-field"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </label>
          <label>
            <span className="admin-label">Confirm new password</span>
            <input
              type="password"
              required
              minLength={8}
              className="admin-field"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </label>
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? <Loader variant="button" label="Saving…" /> : "Update password"}
          </button>
        </form>
      </div>
    </div>
  );
}
