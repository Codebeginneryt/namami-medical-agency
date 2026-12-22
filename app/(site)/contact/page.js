import ContactForm from "@/components/ContactForm";
import { IconPin } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Contact | WhatsApp Orders & Wholesale Enquiries",
  description: `Contact Namami Medical Agency Palwal — phone/WhatsApp ${siteConfig.phone}, email ${siteConfig.email}. Near Panchwati Chowk, Ekta Nagar. GST ${siteConfig.gstin}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const mapsQuery = encodeURIComponent(
    "Panchwati Chowk Ekta Nagar Palwal Ginni Skin Care Hospital"
  );

  return (
    <>
      <section className="border-b border-line bg-[radial-gradient(700px_280px_at_100%_0%,rgba(47,116,168,0.12),transparent_60%),linear-gradient(180deg,#eaf2f8_0%,#f6f9fc_100%)] pb-8 pt-12">
        <div className="container-site">
          <span className="eyebrow">Contact</span>
          <h1 className="mt-1.5 font-display text-[clamp(2rem,3.5vw,2.75rem)] font-bold leading-tight tracking-tight text-navy">
            Talk to Namami Medical Agency
          </h1>
          <p className="mt-3 max-w-2xl text-[1.05rem] text-muted">
            Call, email or WhatsApp for stock checks, schemes and wholesale
            orders. We respond during business hours — {siteConfig.hours}.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
          <div className="panel">
            <h3 className="m-0 mb-3 font-display text-lg text-navy">Reach us directly</h3>
            <ul className="m-0 list-none p-0">
              {[
                ["Phone", <a key="ph" href={`tel:${siteConfig.phoneRaw}`}>{siteConfig.phone}</a>],
                [
                  "WhatsApp",
                  <a key="wa" href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">
                    Open chat
                  </a>,
                ],
                ["Email", <a key="em" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>],
                ["GSTIN", siteConfig.gstin],
                ["Legal name", siteConfig.legalName],
                [
                  "Address",
                  <>
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                    <br />
                    {siteConfig.address.line3}
                  </>,
                ],
                ["Hours", siteConfig.hours],
              ].map(([label, value]) => (
                <li key={label} className="border-b border-line py-3 text-[0.95rem] text-muted last:border-0">
                  <strong className="mb-1 block text-xs uppercase tracking-wider text-navy">
                    {label}
                  </strong>
                  {value}
                </li>
              ))}
            </ul>
            <a
              className="btn btn-outline mt-4"
              href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconPin size={14} />
              Open in Google Maps
            </a>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
