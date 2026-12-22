import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { IconList, IconPhone, IconWhatsApp } from "@/components/Icons";
import { products as staticProducts } from "@/data/products";
import {
  absoluteProductImage,
  getProductByIdWithFallback,
  getRelatedProducts,
} from "@/lib/public-products";
import { siteConfig } from "@/data/site";

export const revalidate = 60;
export const dynamicParams = true;

export function generateStaticParams() {
  return staticProducts.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = params;
  const result = await getProductByIdWithFallback(id);
  if (!result?.product) return { title: "Product" };
  const product = result.product;
  const title = `${product.name} | ${product.category} — Wholesale Palwal`;
  const description = `Buy ${product.name} (${product.composition}) via Namami Medical Agency, Palwal. ${product.category} supply for chemists & clinics. WhatsApp ${siteConfig.phone}.`;
  const ogImage = absoluteProductImage(product, siteConfig.url);
  return {
    title,
    description,
    keywords: [
      product.name,
      product.category,
      "Namami Medical Agency",
      "Palwal wholesaler",
      product.composition,
    ],
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      title: `${product.name} | Namami Medical Agency`,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { id } = params;
  const result = await getProductByIdWithFallback(id);
  if (!result?.product) notFound();

  const product = result.product;
  const related = await getRelatedProducts(product, 4);

  const wa = `https://wa.me/${siteConfig.phoneRaw}?text=${encodeURIComponent(
    `Hello Namami Medical Agency, I want to enquire about ${product.name}.`,
  )}`;

  const imageAbs = absoluteProductImage(product, siteConfig.url);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: imageAbs ? [imageAbs] : undefined,
    brand: { "@type": "Brand", name: "Distributed by Namami Medical Agency" },
    category: product.category,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "INR",
      url: `${siteConfig.url}/products/${product.id}`,
      seller: { "@type": "Organization", name: siteConfig.name },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-line bg-[radial-gradient(700px_280px_at_100%_0%,rgba(47,116,168,0.12),transparent_60%),linear-gradient(180deg,#eaf2f8_0%,#f6f9fc_100%)] pb-6 pt-12">
        <div className="container-site">
          <p className="mb-3">
            <Link href="/products" className="font-bold text-accent">
              ← All products
            </Link>
          </p>
          <span className="eyebrow">{product.category}</span>
          <h1 className="mt-1.5 font-display text-[clamp(2rem,3.5vw,2.75rem)] font-bold leading-tight tracking-tight text-navy">
            {product.name}
          </h1>
          <p className="mt-3 max-w-2xl text-[1.05rem] text-muted">
            {product.composition}
          </p>
        </div>
      </section>

      <section className="section-pad pt-8">
        <div className="container-site">
          <div className="grid items-start gap-8 md:grid-cols-2 md:gap-10">
            <div className="overflow-hidden rounded-[20px] border border-line bg-white shadow-soft">
              <Image
                src={product.image}
                alt={`${product.name} product pack at Namami Medical Agency Palwal`}
                width={720}
                height={720}
                priority
                sizes="(max-width: 900px) 100vw, 540px"
                placeholder={product.blurDataURL ? "blur" : "empty"}
                blurDataURL={product.blurDataURL}
                className="h-auto w-full bg-gradient-to-br from-[#eaf2f8] to-white object-contain"
              />
            </div>

            <div>
              {product.badge ? (
                <span className="chip chip-active mb-4 inline-flex">{product.badge}</span>
              ) : null}

              <div className="panel">
                <h3 className="m-0 mb-3 font-display text-lg text-navy">Product information</h3>
                <ul className="m-0 list-none p-0">
                  {[
                    ["Name", product.name],
                    ["Composition / details", product.composition],
                    ["Category", product.category],
                    ["Type", product.type],
                    ["Distributor", `${siteConfig.name}, ${siteConfig.address.short}`],
                    ["GSTIN", siteConfig.gstin],
                  ].map(([label, value]) => (
                    <li
                      key={label}
                      className="border-b border-line py-3 text-[0.95rem] text-muted last:border-0"
                    >
                      <strong className="mb-1 block text-xs uppercase tracking-wider text-navy">
                        {label}
                      </strong>
                      {value}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="panel mt-4">
                <h3 className="m-0 mb-2 font-display text-lg text-navy">How to order</h3>
                <p className="m-0 text-muted">
                  Message us on WhatsApp with the quantity you need. We confirm
                  batch availability and share the current trade rate for
                  chemists and clinics.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    className="btn btn-primary"
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconWhatsApp size={15} />
                    Enquire on WhatsApp
                  </a>
                  <a className="btn btn-outline" href={`tel:${siteConfig.phoneRaw}`}>
                    <IconPhone size={15} />
                    Call
                  </a>
                  <Link href="/catalog" className="btn btn-outline">
                    <IconList size={15} />
                    Item list
                  </Link>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-line bg-white p-5">
                <h2 className="m-0 font-display text-[1.15rem] text-navy">
                  Wholesale supply of {product.name} in Palwal
                </h2>
                <p className="mb-0 mt-2 text-muted">
                  {product.name} is available through Namami Medical Agency for
                  licensed retail and institutional buyers in Palwal and nearby
                  markets. Composition: {product.composition}. For MRP and pack
                  variants, check our online item list or ask our team.
                </p>
              </div>
            </div>
          </div>

          {related.length ? (
            <div className="mt-14">
              <div className="mb-6">
                <span className="eyebrow">Related</span>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-navy">
                  More in {product.category}
                </h2>
              </div>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
