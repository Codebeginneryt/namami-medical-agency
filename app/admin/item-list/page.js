"use client";

import { useCallback, useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Alert from "@/components/admin/Alert";
import Loader from "@/components/Loader";
import { adminApi, ApiError } from "@/lib/api";

const empty = {
  listId: "",
  name: "",
  company: "",
  pack: "",
  mrp: "",
  isActive: true,
};

export default function AdminItemListPage() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [q, setQ] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.itemList({
        q: q || undefined,
        company: company || undefined,
        status,
        page,
        limit: 40,
      });
      setItems(res.items || []);
      setPagination(res.pagination || null);
      setError("");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load item list");
    } finally {
      setLoading(false);
    }
  }, [q, company, status, page]);

  useEffect(() => {
    load();
  }, [load]);

  function setField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function startEdit(item) {
    setEditingId(item.id);
    setForm({
      listId: String(item.listId ?? item.id ?? ""),
      name: item.name || item.n || "",
      company: item.company || item.c || "",
      pack: item.pack || item.p || "",
      mrp: item.mrp != null ? String(item.mrp) : item.m != null ? String(item.m) : "",
      isActive: item.isActive !== false,
    });
    setInfo("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setForm(empty);
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setInfo("");
    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        company: form.company.trim(),
        pack: form.pack.trim() || null,
        mrp: Number(form.mrp),
        isActive: Boolean(form.isActive),
      };
      if (form.listId.trim()) {
        payload.listId = Number(form.listId);
      }
      if (!payload.name || !payload.company || Number.isNaN(payload.mrp)) {
        throw new ApiError(400, "Name, company and a valid MRP are required");
      }

      if (editingId) {
        await adminApi.updateItemListItem(editingId, payload);
        setInfo("Item updated.");
      } else {
        await adminApi.createItemListItem(payload);
        setInfo("Item created.");
      }
      resetForm();
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete(id, label) {
    if (!window.confirm(`Delete item "${label}" from the price list?`)) return;
    setError("");
    setInfo("");
    try {
      await adminApi.deleteItemListItem(id);
      setInfo("Item deleted.");
      if (editingId === id) resetForm();
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Delete failed");
    }
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="Catalogue"
        title="Item list"
        description="Wholesale price list for the public Item List page (name, pack, company, MRP)."
      />

      {error ? (
        <div className="mb-4">
          <Alert>{error}</Alert>
        </div>
      ) : null}
      {info ? (
        <div className="mb-4">
          <Alert tone="success">{info}</Alert>
        </div>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[340px_minmax(0,1fr)]">
        <form onSubmit={onSubmit} className="admin-panel h-fit space-y-3.5">
          <h2 className="font-display text-lg font-bold text-navy">
            {editingId ? "Edit item" : "Add item"}
          </h2>
          <label>
            <span className="admin-label">List #</span>
            <input
              className="admin-field"
              placeholder="Optional — auto if empty"
              value={form.listId}
              onChange={(e) => setField("listId", e.target.value)}
              inputMode="numeric"
            />
          </label>
          <label>
            <span className="admin-label">Item name *</span>
            <input
              required
              className="admin-field"
              placeholder="Medicine / SKU name"
              value={form.name}
              onChange={(e) => setField("name", e.target.value)}
            />
          </label>
          <label>
            <span className="admin-label">Company *</span>
            <input
              required
              className="admin-field"
              placeholder="Manufacturer"
              value={form.company}
              onChange={(e) => setField("company", e.target.value)}
            />
          </label>
          <label>
            <span className="admin-label">Pack</span>
            <input
              className="admin-field"
              placeholder="e.g. 1*10 TAB"
              value={form.pack}
              onChange={(e) => setField("pack", e.target.value)}
            />
          </label>
          <label>
            <span className="admin-label">MRP (₹) *</span>
            <input
              required
              className="admin-field"
              placeholder="0.00"
              value={form.mrp}
              onChange={(e) => setField("mrp", e.target.value)}
              inputMode="decimal"
            />
          </label>
          <label className="flex items-center gap-2.5 rounded-xl border border-line bg-[#f8fbfe] px-3.5 py-3 text-sm font-semibold text-navy">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setField("isActive", e.target.checked)}
              className="h-4 w-4 accent-navy"
            />
            Active (visible on public Item List)
          </label>
          <div className="flex flex-wrap gap-2 pt-1">
            <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
              {saving ? (
                <Loader variant="button" label="Saving…" />
              ) : editingId ? (
                "Save changes"
              ) : (
                "Create item"
              )}
            </button>
            {editingId ? (
              <button type="button" className="btn btn-outline btn-sm" onClick={resetForm}>
                Cancel
              </button>
            ) : null}
          </div>
        </form>

        <div className="min-w-0">
          <div className="admin-panel mb-4 grid gap-3 sm:grid-cols-3">
            <input
              className="admin-field"
              placeholder="Search name, company, pack…"
              value={q}
              onChange={(e) => {
                setPage(1);
                setQ(e.target.value);
              }}
            />
            <input
              className="admin-field"
              placeholder="Filter company"
              value={company}
              onChange={(e) => {
                setPage(1);
                setCompany(e.target.value);
              }}
            />
            <select
              className="admin-field"
              value={status}
              onChange={(e) => {
                setPage(1);
                setStatus(e.target.value);
              }}
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="admin-table-wrap overflow-x-auto">
            {loading ? <Loader label="Loading item list…" /> : null}
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Item</th>
                  <th>Pack</th>
                  <th>Company</th>
                  <th>MRP</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {items.map((it) => (
                  <tr key={it.id}>
                    <td className="whitespace-nowrap text-muted">
                      {it.listId ?? it.id}
                    </td>
                    <td className="min-w-[160px] font-semibold text-navy">
                      {it.name || it.n}
                    </td>
                    <td className="whitespace-nowrap text-muted">
                      {it.pack || it.p || "—"}
                    </td>
                    <td className="whitespace-nowrap text-muted">
                      {it.company || it.c}
                    </td>
                    <td className="whitespace-nowrap font-semibold text-navy">
                      ₹{Number(it.mrp ?? it.m ?? 0).toFixed(2)}
                    </td>
                    <td>
                      <span
                        className={`admin-badge ${
                          it.isActive ? "admin-badge-ok" : "admin-badge-warn"
                        }`}
                      >
                        {it.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="space-x-3 whitespace-nowrap text-right">
                      <button
                        type="button"
                        className="text-sm font-semibold text-accent hover:underline"
                        onClick={() => startEdit(it)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="text-sm font-semibold text-rose-700 hover:underline"
                        onClick={() => onDelete(it.id, it.name || it.n)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {!loading && !items.length ? (
                  <tr>
                    <td colSpan={7} className="!py-10 text-center text-muted">
                      No items match your filters.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>

          {pagination ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted">
                Page {pagination.page} of {pagination.totalPages} · {pagination.total} items
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  disabled={pagination.page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
