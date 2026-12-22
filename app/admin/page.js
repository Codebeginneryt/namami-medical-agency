"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Alert from "@/components/admin/Alert";
import { adminApi, ApiError } from "@/lib/api";

function StatCard({ label, value, hint }) {
  return (
    <div className="panel">
      <p className="text-xs font-bold uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy">
        {value}
      </p>
      {hint ? <p className="mt-1 text-sm text-muted">{hint}</p> : null}
    </div>
  );
}

export default function AdminOverviewPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await adminApi.dashboard();
        if (!cancelled) setData(res);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : "Failed to load dashboard");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <AdminPageHeader
        title="Overview"
        description="Live inventory snapshot for Namami Medical Agency."
        actions={
          <Link href="/admin/products/new" className="btn btn-primary btn-sm">
            Add product
          </Link>
        }
      />

      {error ? <Alert>{error}</Alert> : null}
      {loading ? <p className="text-muted">Loading dashboard…</p> : null}

      {data ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard label="Total products" value={data.totals.totalProducts} />
            <StatCard label="Active" value={data.totals.activeProducts} />
            <StatCard label="Available" value={data.totals.availableProducts} />
            <StatCard label="Low stock" value={data.totals.lowStock} />
            <StatCard label="Out of stock" value={data.totals.outOfStock} />
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <section className="panel">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-navy">Recent products</h2>
                <Link href="/admin/products" className="text-sm font-semibold text-accent">
                  View all
                </Link>
              </div>
              <ul className="divide-y divide-line">
                {(data.recentProducts || []).map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                    <div>
                      <Link
                        href={`/admin/products/${p.id}`}
                        className="font-semibold text-navy hover:text-accent"
                      >
                        {p.name}
                      </Link>
                      <p className="text-xs text-muted">
                        {p.sku} · stock {p.stockQuantity}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-navy">₹{p.sellingPrice}</span>
                  </li>
                ))}
                {!data.recentProducts?.length ? (
                  <li className="py-3 text-sm text-muted">No products yet.</li>
                ) : null}
              </ul>
            </section>

            <section className="panel">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-navy">Recent activity</h2>
                <Link href="/admin/activity" className="text-sm font-semibold text-accent">
                  View all
                </Link>
              </div>
              <ul className="divide-y divide-line">
                {(data.recentActivity || []).map((a) => (
                  <li key={a.id} className="py-3">
                    <p className="text-sm font-semibold text-navy">{a.action}</p>
                    <p className="text-xs text-muted">
                      {a.entityType}
                      {a.admin?.name ? ` · ${a.admin.name}` : ""} ·{" "}
                      {new Date(a.createdAt).toLocaleString()}
                    </p>
                  </li>
                ))}
                {!data.recentActivity?.length ? (
                  <li className="py-3 text-sm text-muted">No activity yet.</li>
                ) : null}
              </ul>
            </section>
          </div>
        </>
      ) : null}
    </div>
  );
}
