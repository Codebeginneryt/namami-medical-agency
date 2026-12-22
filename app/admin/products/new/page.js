"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import ProductForm from "@/components/admin/ProductForm";
import { adminApi } from "@/lib/api";

export default function NewProductPage() {
  const router = useRouter();

  return (
    <div>
      <AdminPageHeader
        title="Add product"
        description="Create a new catalogue item with image and stock."
        actions={
          <Link href="/admin/products" className="btn btn-outline btn-sm">
            Back to products
          </Link>
        }
      />
      <ProductForm
        submitLabel="Create product"
        onSubmit={async (payload) => {
          const res = await adminApi.createProduct(payload);
          router.push(`/admin/products/${res.product.id}`);
        }}
      />
    </div>
  );
}
