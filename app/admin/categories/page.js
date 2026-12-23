"use client";

import { useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Alert from "@/components/admin/Alert";
import Loader from "@/components/Loader";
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

  return (
    <div>
      <AdminPageHeader
        eyebrow="Catalogue"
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

      <div className="grid gap-5 xl:grid-cols-[340px_minmax(0,1fr)]">
        <form onSubmit={onSubmit} className="admin-panel h-fit space-y-3.5">
          <h2 className="font-display text-lg font-bold text-navy">
            {editingId ? "Edit category" : "Add category"}
          </h2>
          <label>
            <span className="admin-label">Name</span>
            <input
              required
              className="admin-field"
              placeholder="Category name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </label>
          <label>
            <span className="admin-label">Slug</span>
            <input
              className="admin-field"
              placeholder="Optional"
              value={form.slug}
              onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
            />
          </label>
          <label>
            <span className="admin-label">Description</span>
            <textarea
              rows={3}
              className="admin-field"
              placeholder="Short description"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            />
          </label>
          <label className="flex items-center gap-2.5 rounded-xl border border-line bg-[#f8fbfe] px-3.5 py-3 text-sm font-semibold text-navy">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))}
              className="h-4 w-4 accent-navy"
            />
            Active
          </label>
          <div className="flex gap-2 pt-1">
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

        <div className="admin-table-wrap min-w-0 overflow-x-auto">
          {loading ? <Loader label="Loading categories…" /> : null}
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Slug</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.map((c) => (
                <tr key={c.id}>
                  <td className="font-semibold text-navy">{c.name}</td>
                  <td className="text-muted">{c.slug}</td>
                  <td>
                    <span
                      className={`admin-badge ${
                        c.isActive ? "admin-badge-ok" : "admin-badge-warn"
                      }`}
                    >
                      {c.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="space-x-3 text-right">
                    <button
                      type="button"
                      className="text-sm font-semibold text-accent hover:underline"
                      onClick={() => startEdit(c)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="text-sm font-semibold text-rose-700 hover:underline"
                      onClick={() => onDelete(c.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {!loading && !items.length ? (
                <tr>
                  <td colSpan={4} className="!py-10 text-center text-muted">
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
