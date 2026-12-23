import { Suspense } from "react";
import Loader from "@/components/Loader";
import ProductGallery from "@/components/ProductGallery";
import { getProductCatalog } from "@/lib/public-products";
import { siteConfig } from "@/data/site";

export const revalidate = 60;

export async function generateMetadata() {
  const { products } = await getProductCatalog();
  return {
    title: "Products & Medicine Photos",
    description: `Browse ${products.length}+ product photos from Namami Medical Agency Palwal — antibiotics, derma, pediatric, ORS, devices and trade schemes. Enquire on WhatsApp for rates.`,
    alternates: { canonical: "/products" },
    keywords: [
      "Namami Medical Agency products",
      "medicine photos Palwal",
      "pharma stock Palwal",
      "Alkem products Palwal",
    ],
  };
}

export default async function ProductsPage() {
  const { products, categories } = await getProductCatalog();

  return (
    <>
      <section className="border-b border-line bg-[radial-gradient(700px_280px_at_100%_0%,rgba(47,116,168,0.12),transparent_60%),linear-gradient(180deg,#eaf2f8_0%,#f6f9fc_100%)] pb-8 pt-12">
        <div className="container-site">
          <span className="eyebrow">Product gallery</span>
          <h1 className="mt-1.5 font-display text-[clamp(2rem,3.5vw,2.75rem)] font-bold leading-tight tracking-tight text-navy">
            All products with photos
          </h1>
          <p className="mt-3 max-w-2xl text-[1.05rem] text-muted">
            Every pack and scheme flyer from our shelves — filter by stock, new
            arrivals or schemes. For the complete {siteConfig.name} price list
            of 6,000+ SKUs, open the Item List.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site">
          <Suspense
            fallback={<Loader variant="panel" label="Loading products…" />}
          >
            <ProductGallery products={products} categories={categories} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
