"use client";

import { useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Alert from "@/components/admin/Alert";
import { adminApi, ApiError } from "@/lib/api";

export default function StockHistoryPage() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      try {
        const res = await adminApi.stockHistory({ page, limit: 20 });
        if (!cancelled) {
          setItems(res.items || []);
          setPagination(res.pagination || null);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : "Failed to load stock history");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [page]);

  return (
    <div>
      <AdminPageHeader
        title="Stock history"
        description="Audit trail of inventory adjustments."
      />
      {error ? <Alert>{error}</Alert> : null}
      {loading ? <p className="text-muted">Loading…</p> : null}

      <div className="panel overflow-x-auto p-0">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-line bg-soft text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3 font-bold">When</th>
              <th className="px-4 py-3 font-bold">Product</th>
              <th className="px-4 py-3 font-bold">Type</th>
              <th className="px-4 py-3 font-bold">Result</th>
              <th className="px-4 py-3 font-bold">By</th>
              <th className="px-4 py-3 font-bold">Reason</th>
            </tr>
          </thead>
          <tbody>
            {items.map((row) => (
              <tr key={row.id} className="border-b border-line last:border-0">
                <td className="px-4 py-3 text-muted">
                  {new Date(row.createdAt).toLocaleString()}
                </td>
                <td className="px-4 py-3 font-semibold text-navy">
                  {row.product?.name || row.productId}
                </td>
                <td className="px-4 py-3">{row.adjustmentType}</td>
                <td className="px-4 py-3">
                  {row.previousQuantity} → {row.updatedQuantity}
                </td>
                <td className="px-4 py-3 text-muted">{row.updatedBy?.name || "—"}</td>
                <td className="px-4 py-3 text-muted">{row.reason || "—"}</td>
              </tr>
            ))}
            {!loading && !items.length ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted">
                  No stock history yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {pagination && pagination.totalPages > 1 ? (
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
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
      ) : null}
    </div>
  );
}
