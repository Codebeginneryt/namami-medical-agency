import { Suspense } from "react";
import CatalogBrowser from "@/components/CatalogBrowser";
import Loader from "@/components/Loader";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Medicine Item List & Price Catalogue",
  description: `Search Namami Medical Agency's full medicine price list online — 6,200+ items, 160+ companies. Pack sizes & MRP for chemists in Palwal. Confirm trade rates on WhatsApp.`,
  alternates: { canonical: "/catalog" },
  keywords: [
    "Namami Medical Agency price list",
    "medicine catalogue Palwal",
    "pharma item list Haryana",
    "chemist wholesale list Palwal",
  ],
};

export default function CatalogPage() {
  return (
    <>
      <section className="border-b border-line bg-[radial-gradient(700px_280px_at_100%_0%,rgba(47,116,168,0.12),transparent_60%),linear-gradient(180deg,#eaf2f8_0%,#f6f9fc_100%)] pb-8 pt-12">
        <div className="container-site">
          <span className="eyebrow">Price list</span>
          <h1 className="mt-1.5 font-display text-[clamp(2rem,3.5vw,2.75rem)] font-bold leading-tight tracking-tight text-navy">
            Complete medicine item list
          </h1>
          <p className="mt-3 max-w-2xl text-[1.05rem] text-muted">
            Search {siteConfig.name}&apos;s catalogue on this page — filter by
            company, review pack and listed MRP, then confirm live trade rates
            with us. No spreadsheet download required.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site">
          <Suspense
            fallback={<Loader variant="panel" label="Loading catalogue…" />}
          >
            <CatalogBrowser />
          </Suspense>
        </div>
      </section>
    </>
  );
}
