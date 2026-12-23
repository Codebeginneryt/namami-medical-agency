"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Alert from "@/components/admin/Alert";
import Loader from "@/components/Loader";
import { adminApi, ApiError } from "@/lib/api";

function StatCard({ label, value, hint, tone = "default" }) {
  const accents = {
    default: "from-navy to-navy-mid",
    ok: "from-emerald-600 to-emerald-500",
    warn: "from-amber-600 to-amber-500",
    danger: "from-rose-600 to-rose-500",
    info: "from-sky-600 to-accent",
  };

  return (
    <div className="admin-panel relative overflow-hidden !p-5">
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accents[tone] || accents.default}`}
      />
      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
        {label}
      </p>
      <p className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-navy">
        {value}
      </p>
      {hint ? <p className="mt-1 text-sm text-muted">{hint}</p> : null}
    </div>
  );
}

function normalizeDashboard(res) {
  const raw = res?.data && typeof res.data === "object" ? res.data : res || {};
  const totals = raw.totals || raw.stats || raw.summary || {};
  return {
    totals: {
      totalProducts: totals.totalProducts ?? totals.total ?? totals.products ?? 0,
      activeProducts: totals.activeProducts ?? totals.active ?? 0,
      availableProducts: totals.availableProducts ?? totals.available ?? 0,
      lowStock: totals.lowStock ?? totals.low_stock ?? 0,
      outOfStock: totals.outOfStock ?? totals.out_of_stock ?? 0,
    },
    recentProducts: raw.recentProducts || raw.recent_products || [],
    recentActivity: raw.recentActivity || raw.recent_activity || raw.activity || [],
  };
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
        if (!cancelled) setData(normalizeDashboard(res));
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

  const totals = data?.totals;

  return (
    <div>
      <AdminPageHeader
        eyebrow="Dashboard"
        title="Overview"
        description="Live inventory snapshot for Namami Medical Agency."
        actions={
          <Link href="/admin/products/new" className="btn btn-primary btn-sm">
            Add product
          </Link>
        }
      />

      {error ? (
        <div className="mb-5">
          <Alert>{error}</Alert>
        </div>
      ) : null}
      {loading ? <Loader variant="panel" label="Loading dashboard…" /> : null}

      {data && totals ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard label="Total products" value={totals.totalProducts} />
            <StatCard label="Active" value={totals.activeProducts} tone="info" />
            <StatCard label="Available" value={totals.availableProducts} tone="ok" />
            <StatCard label="Low stock" value={totals.lowStock} tone="warn" />
            <StatCard label="Out of stock" value={totals.outOfStock} tone="danger" />
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <section className="admin-panel">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-navy">Recent products</h2>
                <Link href="/admin/products" className="text-sm font-semibold text-accent hover:underline">
                  View all
                </Link>
              </div>
              <ul className="divide-y divide-line">
                {(data.recentProducts || []).map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <Link
                        href={`/admin/products/${p.id}`}
                        className="font-semibold text-navy hover:text-accent"
                      >
                        {p.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-muted">
                        {p.sku} · stock {p.stockQuantity}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg bg-soft px-2.5 py-1 text-sm font-bold text-navy">
                      ₹{p.sellingPrice}
                    </span>
                  </li>
                ))}
                {!data.recentProducts?.length ? (
                  <li className="py-6 text-center text-sm text-muted">No products yet.</li>
                ) : null}
              </ul>
            </section>

            <section className="admin-panel">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-navy">Recent activity</h2>
                <Link href="/admin/activity" className="text-sm font-semibold text-accent hover:underline">
                  View all
                </Link>
              </div>
              <ul className="divide-y divide-line">
                {(data.recentActivity || []).map((a) => (
                  <li key={a.id} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="text-sm font-semibold text-navy">{a.action}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {a.entityType}
                      {a.admin?.name ? ` · ${a.admin.name}` : ""} ·{" "}
                      {a.createdAt ? new Date(a.createdAt).toLocaleString() : "—"}
                    </p>
                  </li>
                ))}
                {!data.recentActivity?.length ? (
                  <li className="py-6 text-center text-sm text-muted">No activity yet.</li>
                ) : null}
              </ul>
            </section>
          </div>
        </>
      ) : null}
    </div>
  );
}
