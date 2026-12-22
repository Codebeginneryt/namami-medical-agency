import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { faqs, siteConfig } from "@/data/site";

export const metadata = {
  keywords: [
    "Namami Medical Agency",
    "Namami Medical Agency Palwal",
    "medicine wholesaler Palwal",
    "pharmaceutical distributor Palwal",
    "pharma distributor Haryana",
    "chemist supply Palwal",
    "medical agency near Panchwati Chowk",
    "Mohit Goyal Namami Medical",
    "GST 06DCEPG4025G2Z0",
    "Alkem distributor Palwal",
    "buy medicines wholesale Palwal",
    "drug stockist Ekta Nagar",
  ],
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "health",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title:
      "Namami Medical Agency — Pharma Distributor in Palwal | Always Deliver More Than Expectations",
    description: siteConfig.longDescription,
    images: [
      {
        url: "/images/logo.png",
        width: 569,
        height: 248,
        alt: "Namami Medical Agency logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Namami Medical Agency | Pharma Distributor Palwal",
    description: siteConfig.description,
    images: ["/images/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export default function SiteLayout({ children }) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      "@id": `${siteConfig.url}/#business`,
      name: siteConfig.name,
      alternateName: ["Namami Medical", "M/S Namami Medical Agency"],
      legalName: siteConfig.legalName,
      description: siteConfig.longDescription,
      url: siteConfig.url,
      telephone: siteConfig.phone,
      email: siteConfig.email,
      vatID: siteConfig.gstin,
      image: `${siteConfig.url}/images/logo.png`,
      logo: `${siteConfig.url}/images/logo.png`,
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
        addressLocality: siteConfig.geo.locality,
        addressRegion: siteConfig.geo.region,
        postalCode: siteConfig.geo.postalCode,
        addressCountry: siteConfig.geo.country,
      },
      areaServed: siteConfig.serviceAreas.map((name) => ({
        "@type": "City",
        name,
      })),
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "09:00",
          closes: "20:00",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      publisher: { "@id": `${siteConfig.url}/#business` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteConfig.url}/catalog?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
