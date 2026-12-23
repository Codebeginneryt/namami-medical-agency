"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Alert from "@/components/admin/Alert";
import Loader from "@/components/Loader";
import { adminApi, ApiError } from "@/lib/api";

export default function AdminProductsPage() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [stock, setStock] = useState("all");
  const [categoryId, setCategoryId] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    adminApi.categories().then((res) => setCategories(res.items || [])).catch(() => {});
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      try {
        const res = await adminApi.products({
          q: q || undefined,
          status,
          stock,
          categoryId: categoryId || undefined,
          page,
          limit: 20,
          sort: "newest",
        });
        if (!cancelled) {
          setItems(res.items || []);
          setPagination(res.pagination || null);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : "Failed to load products");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [q, status, stock, categoryId, page]);

  return (
    <div>
      <AdminPageHeader
        eyebrow="Inventory"
        title="Products"
        description="Search, filter, and manage inventory items."
        actions={
          <Link href="/admin/products/new" className="btn btn-primary btn-sm">
            Add product
          </Link>
        }
      />

      <div className="admin-filters !grid-cols-1 sm:!grid-cols-2 xl:!grid-cols-4">
        <input
          className="admin-field sm:col-span-2"
          placeholder="Search name, SKU, manufacturer…"
          value={q}
          onChange={(e) => {
            setPage(1);
            setQ(e.target.value);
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
          <option value="deleted">Deleted</option>
        </select>
        <select
          className="admin-field"
          value={stock}
          onChange={(e) => {
            setPage(1);
            setStock(e.target.value);
          }}
        >
          <option value="all">All stock</option>
          <option value="in_stock">In stock</option>
          <option value="low_stock">Low stock</option>
          <option value="out_of_stock">Out of stock</option>
        </select>
        <select
          className="admin-field sm:col-span-2 xl:col-span-4"
          value={categoryId}
          onChange={(e) => {
            setPage(1);
            setCategoryId(e.target.value);
          }}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {error ? (
        <div className="mb-4">
          <Alert>{error}</Alert>
        </div>
      ) : null}
      {loading ? <Loader variant="panel" label="Loading products…" /> : null}

      <div className="admin-table-wrap overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Stock</th>
              <th>Price</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="font-semibold text-navy">{p.name}</div>
                  <div className="text-xs text-muted">{p.category?.name || "—"}</div>
                </td>
                <td className="text-muted">{p.sku}</td>
                <td className="font-semibold text-navy">{p.stockQuantity}</td>
                <td className="font-semibold text-navy">₹{p.sellingPrice}</td>
                <td>
                  <span
                    className={`admin-badge ${
                      p.deletedAt
                        ? "admin-badge-muted"
                        : p.isActive
                          ? "admin-badge-ok"
                          : "admin-badge-warn"
                    }`}
                  >
                    {p.deletedAt ? "Deleted" : p.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="text-right">
                  <Link
                    href={`/admin/products/${p.id}`}
                    className="text-sm font-semibold text-accent hover:underline"
                  >
                    Manage
                  </Link>
                </td>
              </tr>
            ))}
            {!loading && !items.length ? (
              <tr>
                <td colSpan={6} className="!py-10 text-center text-muted">
                  No products found.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {pagination && pagination.totalPages > 1 ? (
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-sm text-muted">
            Page {pagination.page} of {pagination.totalPages} · {pagination.total} items
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={page >= pagination.totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
