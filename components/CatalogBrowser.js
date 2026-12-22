"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

const PAGE_SIZE = 40;

export default function CatalogBrowser() {
  const searchParams = useSearchParams();
  const [items, setItems] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [company, setCompany] = useState("all");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setQuery(q);
  }, [searchParams]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const apiBase = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000").replace(
        /\/$/,
        "",
      );
      try {
        // Prefer backend item_list API (same { meta, companies, items } shape)
        let res = await fetch(`${apiBase}/api/catalog`, {
          headers: { Accept: "application/json" },
          signal: AbortSignal.timeout(15000),
        });
        if (!res.ok) {
          // Fallback: Next.js static route (data/item-catalog.json)
          res = await fetch("/api/catalog");
        }
        const data = await res.json();
        if (cancelled) return;
        setItems(data.items || []);
        setCompanies(data.companies || []);
        setMeta(data.meta || null);
      } catch {
        try {
          const res = await fetch("/api/catalog");
          const data = await res.json();
          if (cancelled) return;
          setItems(data.items || []);
          setCompanies(data.companies || []);
          setMeta(data.meta || null);
        } catch {
          if (!cancelled) setItems([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (company !== "all" && it.c !== company) return false;
      if (!q) return true;
      return (
        it.n.toLowerCase().includes(q) ||
        it.c.toLowerCase().includes(q) ||
        (it.p && it.p.toLowerCase().includes(q))
      );
    });
  }, [items, query, company]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  useEffect(() => {
    setPage(1);
  }, [query, company]);

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-3">
        <input
          type="search"
          placeholder="Search medicine name, company or pack…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search item list"
          className="min-w-[200px] flex-1 rounded-xl border border-line bg-white px-4 py-3 text-ink outline-none transition focus:border-accent focus:shadow-[0_0_0_4px_#e3f1fc]"
        />
        <select
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          aria-label="Filter by company"
          className="rounded-xl border border-line bg-white px-4 py-3 text-ink outline-none transition focus:border-accent focus:shadow-[0_0_0_4px_#e3f1fc]"
        >
          <option value="all">All companies ({companies.length || "…"})</option>
          {companies.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name} ({c.count})
            </option>
          ))}
        </select>
      </div>

      {meta ? (
        <p className="mt-0 text-muted">
          Showing from price list — {meta.totalItems.toLocaleString()} items
          across {meta.totalCompanies} companies. MRP as listed; contact us for
          trade rates.
        </p>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[0.9rem]">
            <thead>
              <tr>
                {["#", "Item", "Pack", "Company", "MRP (₹)"].map((h) => (
                  <th
                    key={h}
                    className="sticky top-0 whitespace-nowrap bg-soft px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-navy"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-3.5">
                    Loading item list…
                  </td>
                </tr>
              ) : pageItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-3.5">
                    No items match your search.
                  </td>
                </tr>
              ) : (
                pageItems.map((it) => (
                  <tr key={it.id} className="hover:bg-[#f8fbfe]">
                    <td className="whitespace-nowrap border-b border-line px-4 py-3.5">
                      {it.id}
                    </td>
                    <td className="min-w-[210px] whitespace-normal border-b border-line px-4 py-3.5 font-semibold text-navy">
                      {it.n}
                    </td>
                    <td className="whitespace-nowrap border-b border-line px-4 py-3.5">
                      {it.p || "—"}
                    </td>
                    <td className="whitespace-nowrap border-b border-line px-4 py-3.5">
                      {it.c}
                    </td>
                    <td className="whitespace-nowrap border-b border-line px-4 py-3.5">
                      {Number(it.m).toFixed(2)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-soft px-4 py-3.5">
          <div className="text-sm text-muted">
            {filtered.length.toLocaleString()} result
            {filtered.length === 1 ? "" : "s"} · page {safePage} of {totalPages}
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-line bg-white px-3 py-1.5 text-sm font-semibold text-navy disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-lg border border-line bg-white px-3 py-1.5 text-sm font-semibold text-navy disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
