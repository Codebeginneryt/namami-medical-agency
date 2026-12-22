import Link from "next/link";
import { LegalHero, LegalSection } from "@/components/LegalContent";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Terms & Conditions | Namami Medical Agency",
  description: `Terms and conditions for wholesale supply by Namami Medical Agency, Palwal. No return/exchange, Palwal jurisdiction, and overdue interest policy.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <LegalHero
        eyebrow="Legal"
        title="Terms & Conditions"
        summary={`These terms apply to wholesale enquiries, orders and supply from ${siteConfig.name} (${siteConfig.legalName}), GSTIN ${siteConfig.gstin}, Palwal, Haryana.`}
      />

      <section className="section-pad">
        <div className="container-site max-w-3xl space-y-8">
          <p className="m-0 text-sm text-muted">
            Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}
          </p>

          <LegalSection title="1. About these terms">
            <p>
              By placing an enquiry, order or accepting delivery from{" "}
              {siteConfig.name}, you agree to these Terms & Conditions. We supply
              pharmaceutical and related products primarily to chemists, clinics,
              hospitals and authorised trade buyers.
            </p>
          </LegalSection>

          <LegalSection title="2. Wholesale supply">
            <p>
              Prices, schemes and stock availability shared by phone, WhatsApp,
              email or this website are indicative until confirmed by us at the
              time of billing. MRP shown in our online item list is for
              reference; trade rates are confirmed at order time.
            </p>
            <p>
              Buyers are responsible for holding valid licences required under
              applicable drug and trade laws for the products they purchase.
            </p>
          </LegalSection>

          <LegalSection title="3. Orders, delivery & billing">
            <p>
              Orders may be accepted verbally, via WhatsApp, email or written
              confirmation. A tax invoice will be issued under GSTIN{" "}
              {siteConfig.gstin}. Delivery timelines depend on stock and logistics
              and are not guaranteed unless expressly confirmed in writing.
            </p>
          </LegalSection>

          <LegalSection title="4. Returns & exchange">
            <p className="font-semibold text-navy">
              Goods once sold will not be taken back or exchanged.
            </p>
            <p>
              Please check quantity, batch details and condition at the time of
              receipt. Any shortage or transit damage must be reported
              immediately so we can review the case. This does not create a
              general right of return.
            </p>
          </LegalSection>

          <LegalSection title="5. Payment & interest">
            <p>
              Payment shall be made as per the due date stated on the invoice or
              as otherwise agreed in writing.
            </p>
            <p className="font-semibold text-navy">
              Bills not paid due date will attract 24% interest.
            </p>
            <p>
              We reserve the right to withhold further supplies if dues remain
              unpaid.
            </p>
          </LegalSection>

          <LegalSection title="6. Jurisdiction">
            <p className="font-semibold text-navy">
              All disputes subject to Palwal Jurisdiction only.
            </p>
            <p>
              These terms are governed by the laws of India. Courts at Palwal,
              Haryana shall have exclusive jurisdiction over any dispute arising
              out of or in connection with our supply.
            </p>
          </LegalSection>

          <LegalSection title="7. Website use">
            <p>
              Product photos, catalog data and content on{" "}
              {siteConfig.url.replace(/^https?:\/\//, "")} are for information
              and trade enquiry only. They do not constitute a medical
              prescription or consumer retail offer to patients.
            </p>
          </LegalSection>

          <LegalSection title="8. Contact">
            <p>
              For questions about these terms, contact us at{" "}
              <a className="font-semibold text-accent" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>{" "}
              or{" "}
              <a className="font-semibold text-accent" href={`tel:${siteConfig.phoneRaw}`}>
                {siteConfig.phone}
              </a>
              . Address: {siteConfig.address.short}.
            </p>
            <p>
              Also see our{" "}
              <Link href="/privacy" className="font-semibold text-accent">
                Privacy Policy
              </Link>
              .
            </p>
          </LegalSection>
        </div>
      </section>
    </>
  );
}
