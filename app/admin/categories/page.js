"use client";

import { useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Alert from "@/components/admin/Alert";
import { adminApi, ApiError } from "@/lib/api";

const empty = { name: "", slug: "", description: "", isActive: true };

export default function AdminCategoriesPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await adminApi.categories();
      setItems(res.items || []);
      setError("");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load categories");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setInfo("");
    try {
      const payload = {
        name: form.name.trim(),
        slug: form.slug.trim() || undefined,
        description: form.description.trim() || null,
        isActive: Boolean(form.isActive),
      };
      if (editingId) {
        await adminApi.updateCategory(editingId, payload);
        setInfo("Category updated.");
      } else {
        await adminApi.createCategory(payload);
        setInfo("Category created.");
      }
      setForm(empty);
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Save failed");
    }
  }

  function startEdit(cat) {
    setEditingId(cat.id);
    setForm({
      name: cat.name || "",
      slug: cat.slug || "",
      description: cat.description || "",
      isActive: Boolean(cat.isActive),
    });
    setInfo("");
    setError("");
  }

  async function onDelete(id) {
    if (!window.confirm("Delete this category? Products must not be linked to it.")) return;
    setError("");
    try {
      await adminApi.deleteCategory(id);
      setInfo("Category deleted.");
      if (editingId === id) {
        setEditingId(null);
        setForm(empty);
      }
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
        title="Categories"
        description="Organize products into catalogue groups."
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

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <form onSubmit={onSubmit} className="panel space-y-3 h-fit">
          <h2 className="font-display text-lg font-bold text-navy">
            {editingId ? "Edit category" : "Add category"}
          </h2>
          <input
            required
            className={fieldClass}
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
          <input
            className={fieldClass}
            placeholder="Slug (optional)"
            value={form.slug}
            onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
          />
          <textarea
            rows={3}
            className={fieldClass}
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          />
          <label className="flex items-center gap-2 text-sm font-semibold text-navy">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))}
            />
            Active
          </label>
          <div className="flex gap-2">
            <button type="submit" className="btn btn-primary btn-sm">
              {editingId ? "Save" : "Create"}
            </button>
            {editingId ? (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setEditingId(null);
                  setForm(empty);
                }}
              >
                Cancel
              </button>
            ) : null}
          </div>
        </form>

        <div className="panel overflow-x-auto p-0">
          {loading ? <p className="p-4 text-muted">Loading…</p> : null}
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line bg-soft text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="px-4 py-3 font-bold">Name</th>
                <th className="px-4 py-3 font-bold">Slug</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 font-bold" />
              </tr>
            </thead>
            <tbody>
              {items.map((c) => (
                <tr key={c.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-semibold text-navy">{c.name}</td>
                  <td className="px-4 py-3 text-muted">{c.slug}</td>
                  <td className="px-4 py-3">
                    {c.isActive ? "Active" : "Inactive"}
                  </td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <button
                      type="button"
                      className="text-sm font-semibold text-accent"
                      onClick={() => startEdit(c)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="text-sm font-semibold text-red-700"
                      onClick={() => onDelete(c.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {!loading && !items.length ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-muted">
                    No categories yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
