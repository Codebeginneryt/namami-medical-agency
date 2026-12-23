"use client";

import { useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Alert from "@/components/admin/Alert";
import Loader from "@/components/Loader";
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
        eyebrow="Audit"
        title="Stock history"
        description="Audit trail of inventory adjustments."
      />
      {error ? (
        <div className="mb-4">
          <Alert>{error}</Alert>
        </div>
      ) : null}
      {loading ? <Loader variant="panel" label="Loading stock history…" /> : null}

      <div className="admin-table-wrap overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>When</th>
              <th>Product</th>
              <th>Type</th>
              <th>Result</th>
              <th>By</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {items.map((row) => (
              <tr key={row.id}>
                <td className="text-muted">
                  {new Date(row.createdAt).toLocaleString()}
                </td>
                <td className="font-semibold text-navy">
                  {row.product?.name || row.productId}
                </td>
                <td>
                  <span className="admin-badge admin-badge-muted">{row.adjustmentType}</span>
                </td>
                <td className="font-semibold text-navy">
                  {row.previousQuantity} → {row.updatedQuantity}
                </td>
                <td className="text-muted">{row.updatedBy?.name || "—"}</td>
                <td className="text-muted">{row.reason || "—"}</td>
              </tr>
            ))}
            {!loading && !items.length ? (
              <tr>
                <td colSpan={6} className="!py-10 text-center text-muted">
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
