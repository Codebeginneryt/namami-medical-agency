import Link from "next/link";
import { LegalHero, LegalSection } from "@/components/LegalContent";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Privacy Policy | Namami Medical Agency",
  description: `Privacy policy for Namami Medical Agency website and wholesale enquiries — how we collect, use and protect your contact information.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <LegalHero
        eyebrow="Legal"
        title="Privacy Policy"
        summary={`This policy explains how ${siteConfig.name} collects and uses information when you browse our website or send a wholesale enquiry.`}
      />

      <section className="section-pad">
        <div className="container-site max-w-3xl space-y-8">
          <p className="m-0 text-sm text-muted">
            Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}
          </p>

          <LegalSection title="1. Who we are">
            <p>
              {siteConfig.name} (legal name {siteConfig.legalName}), GSTIN{" "}
              {siteConfig.gstin}, operates this website from {siteConfig.address.short}.
              Contact:{" "}
              <a className="font-semibold text-accent" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
              , {siteConfig.phone}.
            </p>
          </LegalSection>

          <LegalSection title="2. Information we collect">
            <p>We may collect:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Name, phone number, email and message from the contact form</li>
              <li>Business type you select (chemist, clinic, doctor or other)</li>
              <li>Basic technical data such as browser type and pages visited (via hosting / analytics, if enabled)</li>
              <li>Communication records when you contact us by WhatsApp, phone or email</li>
            </ul>
          </LegalSection>

          <LegalSection title="3. How we use your information">
            <p>We use your information to:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Respond to wholesale enquiries and share stock / rate information</li>
              <li>Process and follow up on orders and billing queries</li>
              <li>Send order-related or enquiry confirmation emails</li>
              <li>Improve our website and trade service</li>
            </ul>
            <p>
              We do not sell your personal information to third parties for
              marketing.
            </p>
          </LegalSection>

          <LegalSection title="4. Emails">
            <p>
              When you submit the contact form, we may email your enquiry to our
              agency mailbox and send you a confirmation email. Outgoing mail is
              sent using our configured business email account.
            </p>
          </LegalSection>

          <LegalSection title="5. Sharing">
            <p>
              We may share information with service providers who help us run
              the website or email delivery (for example hosting or SMTP), only
              as needed to provide the service. We may also disclose information
              if required by law or to protect our legal rights.
            </p>
          </LegalSection>

          <LegalSection title="6. Data retention">
            <p>
              Enquiry and business communication records are kept as long as
              needed for trade follow-up, accounting and legal requirements, then
              deleted or archived as appropriate.
            </p>
          </LegalSection>

          <LegalSection title="7. Security">
            <p>
              We take reasonable steps to protect information submitted through
              this website. No method of transmission over the internet is fully
              secure; please avoid sending sensitive medical patient data through
              the public contact form.
            </p>
          </LegalSection>

          <LegalSection title="8. Your choices">
            <p>
              You may request correction or deletion of enquiry details we hold
              about you by emailing{" "}
              <a className="font-semibold text-accent" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
              , subject to legal or accounting retention needs.
            </p>
          </LegalSection>

          <LegalSection title="9. Related terms">
            <p>
              Wholesale supply is also governed by our{" "}
              <Link href="/terms" className="font-semibold text-accent">
                Terms & Conditions
              </Link>
              , including no return/exchange, Palwal jurisdiction and overdue
              interest.
            </p>
          </LegalSection>
        </div>
      </section>
    </>
  );
}
