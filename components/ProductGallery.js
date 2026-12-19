"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";

export default function ProductGallery({ products, categories }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [group, setGroup] = useState("all");

  useEffect(() => {
    const cat = searchParams.get("category");
    const g = searchParams.get("group");
    if (cat) setCategory(cat);
    if (g) setGroup(g);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (group === "stock" && !p.id.startsWith("products-")) return false;
      if (group === "new" && !p.id.startsWith("new-products-")) return false;
      if (group === "schemes" && !p.id.startsWith("details-")) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.composition && p.composition.toLowerCase().includes(q))
      );
    });
  }, [products, query, category, group]);

  function setGroupAndUrl(next) {
    setGroup(next);
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") params.delete("group");
    else params.set("group", next);
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  }

  function setCategoryAndUrl(next) {
    setCategory(next);
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") params.delete("category");
    else params.set("category", next);
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2">
        {[
          { id: "all", label: "All" },
          { id: "stock", label: "Stocked" },
          { id: "new", label: "New arrivals" },
          { id: "schemes", label: "Schemes" },
        ].map((g) => (
          <button
            key={g.id}
            type="button"
            className={`chip ${group === g.id ? "chip-active" : ""}`}
            onClick={() => setGroupAndUrl(g.id)}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="mb-5 flex flex-wrap gap-3">
        <input
          type="search"
          placeholder="Search by name, category or salt…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search products"
          className="min-w-[200px] flex-1 rounded-xl border border-line bg-white px-4 py-3 text-ink outline-none transition focus:border-accent focus:shadow-[0_0_0_4px_#e3f1fc]"
        />
        <select
          value={category}
          onChange={(e) => setCategoryAndUrl(e.target.value)}
          aria-label="Filter by category"
          className="rounded-xl border border-line bg-white px-4 py-3 text-ink outline-none transition focus:border-accent focus:shadow-[0_0_0_4px_#e3f1fc]"
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-0 text-muted">
        Showing{" "}
        <strong className="text-navy">{filtered.length}</strong> product
        {filtered.length === 1 ? "" : "s"}
      </p>

      <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-5">
        {filtered.map((p, i) => (
          <ProductCard key={p.id} product={p} priority={i < 6} />
        ))}
      </div>
    </div>
  );
}
