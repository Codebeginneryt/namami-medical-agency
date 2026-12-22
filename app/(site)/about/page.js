import Link from "next/link";
import Image from "next/image";
import { IconArrow, IconPhone } from "@/components/Icons";
import { getProductCatalog } from "@/lib/public-products";
import { siteConfig } from "@/data/site";

export const revalidate = 60;

export const metadata = {
  title: "About Namami Medical Agency | Pharma Distributor Palwal",
  description: `About Namami Medical Agency (Mohit Goyal) — GST ${siteConfig.gstin}. Medicine wholesaler near Panchwati Chowk, Ekta Nagar, Palwal, Haryana.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Namami Medical Agency, Palwal",
    description: siteConfig.longDescription,
  },
};

export default async function AboutPage() {
  const { products } = await getProductCatalog();
  const cover = products.find((p) => p.featured) || products[0];

  return (
    <>
      <section className="border-b border-line bg-[radial-gradient(700px_280px_at_100%_0%,rgba(47,116,168,0.12),transparent_60%),linear-gradient(180deg,#eaf2f8_0%,#f6f9fc_100%)] pb-8 pt-12">
        <div className="container-site">
          <span className="eyebrow">About us</span>
          <h1 className="mt-1.5 font-display text-[clamp(2rem,3.5vw,2.75rem)] font-bold leading-tight tracking-tight text-navy">
            A Palwal medical agency built for dependable chemist supply
          </h1>
          <p className="mt-3 max-w-2xl text-[1.05rem] text-muted">
            Namami Medical Agency distributes branded and generic medicines,
            dermatology, pediatric lines, ORS, injectables and selected devices
            to retailers and clinics across Palwal and nearby towns.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
          <div>
            <span className="eyebrow">Our story</span>
            <h2 className="mt-1.5 font-display text-[clamp(1.7rem,2.8vw,2.2rem)] font-bold leading-tight tracking-tight text-navy">
              Local stock. Clear communication. GST billing.
            </h2>
            <p className="mt-3 text-muted">
              Chemists do not need another glossy brochure — they need a partner
              who answers WhatsApp, keeps fast movers available, and bills
              correctly. That is how we run Namami Medical Agency from Ekta
              Nagar, near Panchwati Chowk.
            </p>
            <p className="mt-3 text-muted">
              Our tagline is printed on the logo for a reason:{" "}
              <em>{siteConfig.tagline}</em>. We share schemes promptly, help you
              locate pack sizes in our 6,200+ item list, and support urgent
              fills whenever stock allows.
            </p>
            <ul className="mb-6 mt-4 space-y-1">
              {[
                "Trade focus — chemists, clinics & hospitals",
                "160+ companies on the price list",
                "New launches including Alkem Wellness / Novokem",
                "Pickup near Ginni Skin Care Hospital, Panchwati Road",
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
              <Link href="/products" className="btn btn-primary">
                See products
                <IconArrow size={14} />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                <IconPhone size={14} />
                Contact us
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-line bg-soft shadow-soft">
            {cover ? (
              <Image
                src={cover.image}
                alt="Stock at Namami Medical Agency"
                fill
                sizes="(max-width: 900px) 100vw, 480px"
                placeholder={cover.blurDataURL ? "blur" : "empty"}
                blurDataURL={cover.blurDataURL}
                className="object-cover"
                priority
              />
            ) : null}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-site grid gap-4 md:grid-cols-3">
          {[
            ["RANGE", "Depth across therapy areas", "Antibiotics, pain relief, GI, derma, cold & cough, baby care, hematinics, vitamins and devices — so you can consolidate orders."],
            ["TRUST", "Registered & transparent", `Legal name ${siteConfig.legalName}, GSTIN ${siteConfig.gstin}. Every invoice is GST-compliant for your accounts.`],
            ["ACCESS", "Easy to reach", `Call or WhatsApp ${siteConfig.phone}, email ${siteConfig.email}, or visit during ${siteConfig.hours}.`],
          ].map(([num, title, text]) => (
            <article key={num} className="rounded-xl border border-line bg-white p-6">
              <div className="mb-3 text-xs font-extrabold tracking-widest text-accent">{num}</div>
              <h3 className="m-0 font-display text-lg text-navy">{title}</h3>
              <p className="mt-2 text-[0.95rem] text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="container-site">
          <div className="panel">
            <h3 className="m-0 mb-3 font-display text-lg text-navy">Business registration details</h3>
            <ul className="m-0 list-none p-0">
              {[
                ["Trade name", siteConfig.tradeName],
                ["Legal name", siteConfig.legalName],
                ["GSTIN", siteConfig.gstin],
                [
                  "Principal place of business",
                  <>
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                    <br />
                    {siteConfig.address.line3}
                  </>,
                ],
                ["Phone", <a key="p" href={`tel:${siteConfig.phoneRaw}`}>{siteConfig.phone}</a>],
                ["Email", <a key="e" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>],
              ].map(([label, value]) => (
                <li key={label} className="border-b border-line py-3 text-[0.95rem] text-muted last:border-0">
                  <strong className="mb-1 block text-xs uppercase tracking-wider text-navy">{label}</strong>
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
