"use client";

import { useEffect, useState } from "react";
import Alert from "@/components/admin/Alert";
import { Loader } from "@/components/Loader";
import { adminApi, ApiError } from "@/lib/api";

const empty = {
  name: "",
  sku: "",
  categoryId: "",
  manufacturer: "",
  description: "",
  composition: "",
  productType: "",
  sellingPrice: "",
  mrp: "",
  stockQuantity: "0",
  packSize: "",
  batchNumber: "",
  manufacturingDate: "",
  expiryDate: "",
  imageUrl: "",
  imagePublicId: "",
  lowStockThreshold: "10",
  isActive: true,
  isFeatured: false,
};

function toDateInput(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
}

export default function ProductForm({ initial, onSubmit, submitLabel = "Save product" }) {
  const [form, setForm] = useState(() =>
    initial
      ? {
          ...empty,
          ...initial,
          sellingPrice: initial.sellingPrice ?? "",
          mrp: initial.mrp ?? "",
          stockQuantity: String(initial.stockQuantity ?? 0),
          lowStockThreshold: String(initial.lowStockThreshold ?? 10),
          manufacturingDate: toDateInput(initial.manufacturingDate),
          expiryDate: toDateInput(initial.expiryDate),
          manufacturer: initial.manufacturer || "",
          description: initial.description || "",
          composition: initial.composition || "",
          productType: initial.productType || "",
          batchNumber: initial.batchNumber || "",
          imagePublicId: initial.imagePublicId || "",
          categoryId: initial.categoryId || initial.category?.id || "",
        }
      : empty,
  );
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    adminApi.categories().then((res) => setCategories(res.items || [])).catch(() => {});
  }, []);

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const res = await adminApi.upload(file);
      setForm((prev) => ({
        ...prev,
        imageUrl: res.imageUrl,
        imagePublicId: res.imagePublicId,
      }));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const payload = {
        name: form.name.trim(),
        sku: form.sku.trim(),
        categoryId: form.categoryId,
        manufacturer: form.manufacturer.trim() || null,
        description: form.description.trim() || null,
        composition: form.composition.trim() || null,
        productType: form.productType.trim() || null,
        sellingPrice: Number(form.sellingPrice),
        mrp: form.mrp === "" || form.mrp === null ? null : Number(form.mrp),
        stockQuantity: Number(form.stockQuantity),
        packSize: form.packSize.trim(),
        batchNumber: form.batchNumber.trim() || null,
        manufacturingDate: form.manufacturingDate || null,
        expiryDate: form.expiryDate || null,
        imageUrl: form.imageUrl.trim(),
        imagePublicId: form.imagePublicId.trim() || null,
        lowStockThreshold: Number(form.lowStockThreshold),
        isActive: Boolean(form.isActive),
        isFeatured: Boolean(form.isFeatured),
      };
      await onSubmit(payload);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }

  const fieldClass = "admin-field";

  return (
    <form onSubmit={handleSubmit} className="admin-panel space-y-5">
      {error ? <Alert>{error}</Alert> : null}

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block md:col-span-2">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Name
          </span>
          <input
            required
            className={fieldClass}
            value={form.name}
            onChange={(e) => setField("name", e.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            SKU
          </span>
          <input
            required
            className={fieldClass}
            value={form.sku}
            onChange={(e) => setField("sku", e.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Category
          </span>
          <select
            required
            className={fieldClass}
            value={form.categoryId}
            onChange={(e) => setField("categoryId", e.target.value)}
          >
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Selling price
          </span>
          <input
            required
            type="number"
            min="0"
            step="0.01"
            className={fieldClass}
            value={form.sellingPrice}
            onChange={(e) => setField("sellingPrice", e.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            MRP
          </span>
          <input
            type="number"
            min="0"
            step="0.01"
            className={fieldClass}
            value={form.mrp}
            onChange={(e) => setField("mrp", e.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Stock quantity
          </span>
          <input
            required
            type="number"
            min="0"
            step="1"
            className={fieldClass}
            value={form.stockQuantity}
            onChange={(e) => setField("stockQuantity", e.target.value)}
            disabled={Boolean(initial)}
          />
          {initial ? (
            <span className="mt-1 block text-xs text-muted">
              Use Stock actions on the product page to adjust inventory.
            </span>
          ) : null}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Pack size
          </span>
          <input
            required
            className={fieldClass}
            value={form.packSize}
            onChange={(e) => setField("packSize", e.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Low stock threshold
          </span>
          <input
            type="number"
            min="0"
            step="1"
            className={fieldClass}
            value={form.lowStockThreshold}
            onChange={(e) => setField("lowStockThreshold", e.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Manufacturer
          </span>
          <input
            className={fieldClass}
            value={form.manufacturer}
            onChange={(e) => setField("manufacturer", e.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Product type
          </span>
          <input
            className={fieldClass}
            value={form.productType}
            onChange={(e) => setField("productType", e.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Batch number
          </span>
          <input
            className={fieldClass}
            value={form.batchNumber}
            onChange={(e) => setField("batchNumber", e.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Manufacturing date
          </span>
          <input
            type="date"
            className={fieldClass}
            value={form.manufacturingDate}
            onChange={(e) => setField("manufacturingDate", e.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Expiry date
          </span>
          <input
            type="date"
            className={fieldClass}
            value={form.expiryDate}
            onChange={(e) => setField("expiryDate", e.target.value)}
          />
        </label>
        <label className="block md:col-span-2">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Composition
          </span>
          <input
            className={fieldClass}
            value={form.composition}
            onChange={(e) => setField("composition", e.target.value)}
          />
        </label>
        <label className="block md:col-span-2">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Description
          </span>
          <textarea
            rows={3}
            className={fieldClass}
            value={form.description}
            onChange={(e) => setField("description", e.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
            Image URL
          </span>
          <input
            required
            className={fieldClass}
            value={form.imageUrl}
            onChange={(e) => setField("imageUrl", e.target.value)}
            placeholder="https://…"
          />
        </label>
        <label className={`btn btn-outline cursor-pointer ${uploading ? "pointer-events-none opacity-70" : ""}`}>
          {uploading ? (
            <Loader variant="button" label="Uploading…" />
          ) : (
            "Upload image"
          )}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={onUpload}
            disabled={uploading}
          />
        </label>
      </div>

      {form.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={form.imageUrl}
          alt="Product preview"
          className="h-28 w-28 rounded-xl border border-line object-cover"
        />
      ) : null}

      <div className="flex flex-wrap gap-4">
        <label className="flex items-center gap-2 text-sm font-semibold text-navy">
          <input
            type="checkbox"
            checked={form.isActive}
            onChange={(e) => setField("isActive", e.target.checked)}
          />
          Active
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold text-navy">
          <input
            type="checkbox"
            checked={form.isFeatured}
            onChange={(e) => setField("isFeatured", e.target.checked)}
          />
          Featured
        </label>
      </div>

      <button type="submit" className="btn btn-primary" disabled={busy || uploading}>
        {busy ? <Loader variant="button" label="Saving…" /> : submitLabel}
      </button>
    </form>
  );
}
