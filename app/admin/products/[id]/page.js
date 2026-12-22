"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Alert from "@/components/admin/Alert";
import ProductForm from "@/components/admin/ProductForm";
import { adminApi, ApiError } from "@/lib/api";

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(true);
  const [stockType, setStockType] = useState("INCREASE");
  const [stockQty, setStockQty] = useState("1");
  const [stockReason, setStockReason] = useState("");
  const [price, setPrice] = useState("");
  const [mrp, setMrp] = useState("");

  async function load() {
    setLoading(true);
    try {
      const res = await adminApi.product(id);
      setProduct(res.product);
      setPrice(String(res.product.sellingPrice ?? ""));
      setMrp(res.product.mrp == null ? "" : String(res.product.mrp));
      setError("");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load product");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function onStock(e) {
    e.preventDefault();
    setInfo("");
    setError("");
    try {
      const res = await adminApi.patchStock(id, {
        adjustmentType: stockType,
        quantity: Number(stockQty),
        reason: stockReason || null,
      });
      setProduct(res.product);
      setInfo("Stock updated.");
      setStockReason("");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Stock update failed");
    }
  }

  async function onPrice(e) {
    e.preventDefault();
    setInfo("");
    setError("");
    try {
      const res = await adminApi.patchPrice(id, {
        sellingPrice: Number(price),
        mrp: mrp === "" ? null : Number(mrp),
      });
      setProduct(res.product);
      setInfo("Price updated.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Price update failed");
    }
  }

  async function onToggleActive() {
    setInfo("");
    setError("");
    try {
      const res = await adminApi.patchStatus(id, { isActive: !product.isActive });
      setProduct(res.product);
      setInfo(res.product.isActive ? "Product activated." : "Product deactivated.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Status update failed");
    }
  }

  async function onToggleFeatured() {
    setInfo("");
    setError("");
    try {
      const res = await adminApi.patchStatus(id, { isFeatured: !product.isFeatured });
      setProduct(res.product);
      setInfo(res.product.isFeatured ? "Marked featured." : "Unmarked featured.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Status update failed");
    }
  }

  async function onDelete() {
    if (!window.confirm("Soft-delete this product? It will leave the public catalogue.")) return;
    setError("");
    try {
      await adminApi.deleteProduct(id);
      router.push("/admin/products");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Delete failed");
    }
  }

  if (loading) return <p className="text-muted">Loading product…</p>;
  if (!product) return <Alert>{error || "Product not found"}</Alert>;

  return (
    <div>
      <AdminPageHeader
        title={product.name}
        description={`${product.sku} · stock ${product.stockQuantity}`}
        actions={
          <>
            <Link href="/admin/products" className="btn btn-outline btn-sm">
              Back
            </Link>
            {!product.deletedAt ? (
              <button type="button" className="btn btn-outline btn-sm" onClick={onDelete}>
                Delete
              </button>
            ) : null}
          </>
        }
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

      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        <form onSubmit={onStock} className="panel space-y-3">
          <h2 className="font-display text-lg font-bold text-navy">Adjust stock</h2>
          <select
            className="w-full rounded-xl border border-line px-3 py-2.5"
            value={stockType}
            onChange={(e) => setStockType(e.target.value)}
          >
            <option value="INCREASE">Increase</option>
            <option value="DECREASE">Decrease</option>
            <option value="SET">Set</option>
          </select>
          <input
            type="number"
            min="0"
            required
            className="w-full rounded-xl border border-line px-3 py-2.5"
            value={stockQty}
            onChange={(e) => setStockQty(e.target.value)}
          />
          <input
            className="w-full rounded-xl border border-line px-3 py-2.5"
            placeholder="Reason (optional)"
            value={stockReason}
            onChange={(e) => setStockReason(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-sm w-full">
            Update stock
          </button>
        </form>

        <form onSubmit={onPrice} className="panel space-y-3">
          <h2 className="font-display text-lg font-bold text-navy">Update price</h2>
          <input
            type="number"
            min="0"
            step="0.01"
            required
            className="w-full rounded-xl border border-line px-3 py-2.5"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Selling price"
          />
          <input
            type="number"
            min="0"
            step="0.01"
            className="w-full rounded-xl border border-line px-3 py-2.5"
            value={mrp}
            onChange={(e) => setMrp(e.target.value)}
            placeholder="MRP"
          />
          <button type="submit" className="btn btn-primary btn-sm w-full">
            Update price
          </button>
        </form>

        <div className="panel space-y-3">
          <h2 className="font-display text-lg font-bold text-navy">Status</h2>
          <p className="text-sm text-muted">
            Active: <strong className="text-navy">{product.isActive ? "Yes" : "No"}</strong>
            <br />
            Featured:{" "}
            <strong className="text-navy">{product.isFeatured ? "Yes" : "No"}</strong>
          </p>
          <button type="button" className="btn btn-outline btn-sm w-full" onClick={onToggleActive}>
            {product.isActive ? "Deactivate" : "Activate"}
          </button>
          <button
            type="button"
            className="btn btn-outline btn-sm w-full"
            onClick={onToggleFeatured}
          >
            {product.isFeatured ? "Unfeature" : "Feature"}
          </button>
        </div>
      </div>

      <h2 className="mb-3 font-display text-lg font-bold text-navy">Edit details</h2>
      <ProductForm
        initial={product}
        submitLabel="Save changes"
        onSubmit={async (payload) => {
          const { stockQuantity, ...rest } = payload;
          const res = await adminApi.updateProduct(id, rest);
          setProduct(res.product);
          setInfo("Product saved.");
        }}
      />
    </div>
  );
}
