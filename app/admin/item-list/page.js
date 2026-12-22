"use client";

import { useCallback, useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Alert from "@/components/admin/Alert";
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

  const fieldClass =
    "w-full rounded-xl border border-line px-3.5 py-2.5 outline-none focus:border-accent";

  return (
    <div>
      <AdminPageHeader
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

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <form onSubmit={onSubmit} className="panel h-fit space-y-3">
          <h2 className="font-display text-lg font-bold text-navy">
            {editingId ? "Edit item" : "Add item"}
          </h2>
          <input
            className={fieldClass}
            placeholder="List # (optional — auto if empty)"
            value={form.listId}
            onChange={(e) => setField("listId", e.target.value)}
            inputMode="numeric"
          />
          <input
            required
            className={fieldClass}
            placeholder="Item name *"
            value={form.name}
            onChange={(e) => setField("name", e.target.value)}
          />
          <input
            required
            className={fieldClass}
            placeholder="Company *"
            value={form.company}
            onChange={(e) => setField("company", e.target.value)}
          />
          <input
            className={fieldClass}
            placeholder="Pack (e.g. 1*10 TAB)"
            value={form.pack}
            onChange={(e) => setField("pack", e.target.value)}
          />
          <input
            required
            className={fieldClass}
            placeholder="MRP (₹) *"
            value={form.mrp}
            onChange={(e) => setField("mrp", e.target.value)}
            inputMode="decimal"
          />
          <label className="flex items-center gap-2 text-sm font-semibold text-navy">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setField("isActive", e.target.checked)}
            />
            Active (visible on public Item List)
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
              {saving ? "Saving…" : editingId ? "Save changes" : "Create item"}
            </button>
            {editingId ? (
              <button type="button" className="btn btn-outline btn-sm" onClick={resetForm}>
                Cancel
              </button>
            ) : null}
          </div>
        </form>

        <div>
          <div className="panel mb-4 grid gap-3 md:grid-cols-3">
            <input
              className="rounded-xl border border-line px-3.5 py-2.5 outline-none focus:border-accent md:col-span-1"
              placeholder="Search name, company, pack…"
              value={q}
              onChange={(e) => {
                setPage(1);
                setQ(e.target.value);
              }}
            />
            <input
              className="rounded-xl border border-line px-3.5 py-2.5 outline-none focus:border-accent"
              placeholder="Filter company"
              value={company}
              onChange={(e) => {
                setPage(1);
                setCompany(e.target.value);
              }}
            />
            <select
              className="rounded-xl border border-line px-3.5 py-2.5 outline-none focus:border-accent"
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

          <div className="panel overflow-x-auto p-0">
            {loading ? <p className="p-4 text-muted">Loading item list…</p> : null}
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-line bg-soft text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-4 py-3 font-bold">#</th>
                  <th className="px-4 py-3 font-bold">Item</th>
                  <th className="px-4 py-3 font-bold">Pack</th>
                  <th className="px-4 py-3 font-bold">Company</th>
                  <th className="px-4 py-3 font-bold">MRP</th>
                  <th className="px-4 py-3 font-bold">Status</th>
                  <th className="px-4 py-3 font-bold" />
                </tr>
              </thead>
              <tbody>
                {items.map((it) => (
                  <tr key={it.id} className="border-b border-line last:border-0">
                    <td className="whitespace-nowrap px-4 py-3 text-muted">
                      {it.listId ?? it.id}
                    </td>
                    <td className="min-w-[160px] px-4 py-3 font-semibold text-navy">
                      {it.name || it.n}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-muted">
                      {it.pack || it.p || "—"}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-muted">
                      {it.company || it.c}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-navy">
                      ₹{Number(it.mrp ?? it.m ?? 0).toFixed(2)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-md px-2 py-1 text-xs font-bold ${
                          it.isActive
                            ? "bg-accent-soft text-navy"
                            : "bg-[#fff4e5] text-[#8a5a00]"
                        }`}
                      >
                        {it.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="space-x-3 whitespace-nowrap px-4 py-3 text-right">
                      <button
                        type="button"
                        className="text-sm font-semibold text-accent"
                        onClick={() => startEdit(it)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="text-sm font-semibold text-red-700"
                        onClick={() => onDelete(it.id, it.name || it.n)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {!loading && !items.length ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-muted">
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
