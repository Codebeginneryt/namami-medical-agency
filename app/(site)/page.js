import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import {
  categoryIcons,
  IconArrow,
  IconList,
  IconPhone,
  IconWhatsApp,
} from "@/components/Icons";
import { getProductCatalog } from "@/lib/public-products";
import { faqs, homeCategories, siteConfig } from "@/data/site";

export const revalidate = 60;

export const metadata = {
  title:
    "Namami Medical Agency | Medicine Wholesaler & Pharma Distributor in Palwal, Haryana",
  description: siteConfig.longDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Namami Medical Agency — Wholesale Medicines in Palwal",
    description: siteConfig.longDescription,
  },
};

function SectionHead({ eyebrow, title, text, action }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-xl">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="mt-1.5 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-tight tracking-tight text-navy">
          {title}
        </h2>
        {text ? <p className="mt-2.5 text-[1.05rem] text-muted">{text}</p> : null}
      </div>
      {action}
    </div>
  );
}

export default async function HomePage() {
  const { products, galleryGroups } = await getProductCatalog();
  const featured = products.filter((p) => p.featured).slice(0, 12);
  const heroSlides = featured.slice(0, 4);
  const newArrivals = products.filter((p) => p.badge === "New").slice(0, 6);
  const schemes =
    galleryGroups.find((g) => g.key === "schemes")?.products.slice(0, 4) || [];
  const aboutImage = featured[2] || products[0];

  return (
    <>
      <Hero slides={heroSlides} />

      <div className="overflow-hidden border-y border-line bg-white py-5" aria-label="Companies we stock">
        <div className="flex w-max animate-marquee gap-10">
          {[...siteConfig.brands, ...siteConfig.brands].map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="whitespace-nowrap text-sm font-bold uppercase tracking-wider text-muted"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>

      <section className="section-pad">
        <div className="container-site">
          <SectionHead
            eyebrow="At a glance"
            title="Built for daily chemist supply in Palwal"
            text="From fast movers to specialty dermatology — one GST-registered agency for rates, schemes and stock confirmation."
          />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              ["6,200+", "Items searchable in our online price list"],
              ["160+", "Pharma companies across brands & generics"],
              [String(products.length), "Product photos ready to browse"],
              ["Mon–Sat", siteConfig.hours.replace("Mon – Sat: ", "")],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-xl border border-line bg-white p-5 transition hover:-translate-y-1 hover:shadow-soft"
              >
                <strong className="block font-display text-[1.85rem] font-extrabold tracking-tight text-navy">
                  {value}
                </strong>
                <span className="text-[0.92rem] text-muted">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-site">
          <SectionHead
            eyebrow="Shop by need"
            title="Categories chemists ask for every week"
            text="Jump into the gallery filtered by what you usually refill — pain relief, antibiotics, derma, baby care and more."
            action={
              <Link href="/products" className="btn btn-outline">
                All products
                <IconArrow size={14} />
              </Link>
            }
          />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-3.5">
            {homeCategories.map((cat) => {
              const Icon = categoryIcons[cat.key];
              return (
                <Link
                  key={cat.key}
                  href={`/products?category=${encodeURIComponent(cat.key)}`}
                  className="grid grid-cols-[44px_1fr] items-center gap-3.5 rounded-xl border border-line bg-white px-4 py-4 transition hover:-translate-y-0.5 hover:border-[#b7cee3] hover:bg-gradient-to-b hover:from-white hover:to-[#f7fbfe] hover:shadow-soft"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-[11px] bg-gradient-to-br from-[#e7f1f9] to-[#d5e7f4] text-navy">
                    {Icon ? <Icon size={20} /> : null}
                  </span>
                  <span className="min-w-0">
                    <strong className="block text-[0.95rem] tracking-tight text-navy">
                      {cat.label}
                    </strong>
                    <span className="mt-0.5 block text-sm text-muted">{cat.hint}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-site">
          <SectionHead
            eyebrow="Featured stock"
            title="Medicines & wellness moving from our shelves"
            text="Real pack photos from Namami Medical Agency — enquire on WhatsApp for live availability and trade rates."
            action={
              <Link href="/products" className="btn btn-primary">
                View gallery
                <IconArrow size={14} />
              </Link>
            }
          />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-5">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 4} />
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-site grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
          <div>
            <span className="eyebrow">Why retailers stay with us</span>
            <h2 className="mt-1.5 font-display text-[clamp(1.7rem,2.8vw,2.2rem)] font-bold leading-tight tracking-tight text-navy">
              Steady fills, clear billing, local WhatsApp support
            </h2>
            <p className="mt-3 text-muted">
              Namami Medical Agency is not a marketplace listing — we are a
              Palwal-based distributor working with chemists and clinics who
              need dependable supply near Panchwati Chowk, Ekta Nagar.
            </p>
            <ul className="mb-6 mt-4 space-y-1">
              {[
                "Wide coverage: Abbott, Alkem, Cipla, Mankind, GSK & more",
                "Active trade schemes and new Novokem / Alkem launches",
                `GSTIN ${siteConfig.gstin} — transparent invoices`,
                "Quick stock check on phone or WhatsApp",
                "Pickup-friendly location opposite Ginni Skin Care Hospital",
              ].map((item) => (
                <li
                  key={item}
                  className="relative py-1.5 pl-7 font-medium text-ink before:absolute before:left-0 before:top-[0.7rem] before:h-3.5 before:w-3.5 before:rounded-full before:bg-accent-soft before:shadow-[inset_0_0_0_4px_#1e88e5] before:content-['']"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link href="/about" className="btn btn-primary">
                About the agency
                <IconArrow size={14} />
              </Link>
              <Link href="/catalog" className="btn btn-outline">
                <IconList size={14} />
                Browse 6,200+ items
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-line bg-soft shadow-soft">
            {aboutImage ? (
              <Image
                src={aboutImage.image}
                alt={aboutImage.name}
                fill
                sizes="(max-width: 900px) 100vw, 480px"
                placeholder={aboutImage.blurDataURL ? "blur" : "empty"}
                blurDataURL={aboutImage.blurDataURL}
                className="object-cover"
              />
            ) : null}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-site">
          <SectionHead
            eyebrow="New arrivals"
            title="Fresh launches & devices"
            text="Digital thermometers, abdominal supports, nutraceuticals and more — ask us to hold stock for your counter."
          />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-5">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-site">
          <SectionHead
            eyebrow="How ordering works"
            title="Three simple steps to refill your shelf"
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [
                "01",
                "Search the list",
                "Use the online Item List to find pack size and listed MRP across 6,200+ medicines — no spreadsheet download needed.",
              ],
              [
                "02",
                "WhatsApp your order",
                `Send product names and quantities to ${siteConfig.phone}. We confirm availability and share the trade rate.`,
              ],
              [
                "03",
                "Bill & dispatch",
                "Collect near Panchwati Chowk or arrange delivery as per mutual schedule — GST invoice every time.",
              ],
            ].map(([num, title, text]) => (
              <article
                key={num}
                className="rounded-xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="mb-3 text-xs font-extrabold tracking-widest text-accent">
                  {num}
                </div>
                <h3 className="m-0 font-display text-lg tracking-tight text-navy">
                  {title}
                </h3>
                <p className="mt-2 text-[0.95rem] text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {schemes.length ? (
        <section className="pb-20">
          <div className="container-site">
            <SectionHead
              eyebrow="Trade schemes"
              title="Offers we share with retailers"
              text="Scheme flyers for dermas, dry syrups, hematinics and seasonal bonanzas — ask for the latest validity before ordering."
              action={
                <Link href="/products?group=schemes" className="btn btn-outline">
                  All schemes
                  <IconArrow size={14} />
                </Link>
              }
            />
            <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-5">
              {schemes.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="pb-20">
        <div className="container-site">
          <SectionHead
            eyebrow="Service area"
            title="Serving Palwal, Delhi NCR and nearby markets"
            text="Chemists, clinics, sub stockists and super stockists across these areas regularly source from Namami Medical Agency."
          />
          <div className="mb-5 flex flex-wrap gap-2">
            {siteConfig.serviceAreas.map((area) => (
              <span key={area} className="chip chip-active cursor-default">
                {area}
              </span>
            ))}
          </div>
          <div className="panel">
            <div className="grid gap-4 md:grid-cols-2">
              <ul className="m-0 list-none space-y-0 p-0">
                <li className="border-b border-line py-3 text-[0.95rem] text-muted">
                  <strong className="mb-1 block text-xs uppercase tracking-wider text-navy">
                    Address
                  </strong>
                  {siteConfig.address.line2}
                  <br />
                  {siteConfig.address.line3}
                </li>
                <li className="py-3 text-[0.95rem] text-muted">
                  <strong className="mb-1 block text-xs uppercase tracking-wider text-navy">
                    Phone / WhatsApp
                  </strong>
                  <a href={`tel:${siteConfig.phoneRaw}`}>{siteConfig.phone}</a>
                </li>
              </ul>
              <ul className="m-0 list-none space-y-0 p-0">
                <li className="border-b border-line py-3 text-[0.95rem] text-muted">
                  <strong className="mb-1 block text-xs uppercase tracking-wider text-navy">
                    Email
                  </strong>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </li>
                <li className="py-3 text-[0.95rem] text-muted">
                  <strong className="mb-1 block text-xs uppercase tracking-wider text-navy">
                    GSTIN · Legal name
                  </strong>
                  {siteConfig.gstin} · {siteConfig.legalName}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-site">
          <SectionHead
            eyebrow="FAQ"
            title="Questions retailers ask before opening an account"
          />
          <div className="grid max-w-[820px] gap-3">
            {faqs.map((item) => (
              <article key={item.q} className="rounded-xl border border-line bg-white px-5 py-4">
                <h3 className="m-0 text-[1.02rem] text-navy">{item.q}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-site">
          <div className="rounded-[20px] border border-line bg-white px-7 py-8">
            <h2 className="m-0 font-display text-[1.45rem] tracking-tight text-navy">
              Pharmaceutical distributor in Palwal — Namami Medical Agency
            </h2>
            <div className="prose-wide mt-3 max-w-[720px] space-y-3 text-muted">
              <p>
                <strong>Namami Medical Agency</strong> is a trusted{" "}
                <strong>medicine wholesaler in Palwal, Haryana</strong>,
                operated under legal name <strong>Mohit Goyal</strong> with
                GSTIN <strong>{siteConfig.gstin}</strong>. Our principal place
                of business is near <strong>Panchwati Chowk, Ekta Nagar</strong>
                , opposite Ginni Skin Care Hospital on Panchwati Road.
              </p>
              <p>
                Retailers can browse product photos on this website and search
                the full{" "}
                <Link href="/catalog" className="font-bold text-accent">
                  item list
                </Link>{" "}
                for pack and MRP details before confirming trade rates on
                WhatsApp.
              </p>
              <p>
                Contact us at {siteConfig.phone} or {siteConfig.email}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-site">
          <div className="relative flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-br from-navy-deep via-[#0f3a62] to-[#1a5a88] px-8 py-10 text-white before:absolute before:-right-16 before:-top-20 before:h-72 before:w-72 before:rounded-full before:bg-white/5 before:content-['']">
            <div className="relative">
              <h2 className="m-0 font-display text-[clamp(1.4rem,2.5vw,1.85rem)] tracking-tight">
                Ready to check stock or place an order?
              </h2>
              <p className="mt-2 max-w-xl text-white/85">
                WhatsApp the product name and quantity — we reply with
                availability and rates during business hours.
              </p>
            </div>
            <div className="relative flex flex-wrap gap-2.5">
              <a
                className="btn btn-light"
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconWhatsApp size={15} />
                WhatsApp {siteConfig.phone}
              </a>
              <Link href="/contact" className="btn btn-ghost">
                <IconPhone size={15} />
                Contact form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
