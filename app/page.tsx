import type { Metadata } from "next";
import {
  CTABanner,
  EventsSection,
  FAQSection,
  HeroSection,
  HoursLocationCard,
  ProcessSection,
  ServicesSection,
  StatsSection,
  WhyUsSection,
} from "@/components/sections";
import { siteContent } from "@/content/site-content";

const { home, agencyName, siteUrl } = siteContent;

export const metadata: Metadata = {
  title: home.meta.title,
  description: home.meta.description,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: home.meta.title,
    description: home.meta.description,
    url: siteUrl,
    images: [{ url: home.meta.ogImage, width: 1200, height: 630, alt: agencyName }],
  },
  twitter: {
    title: home.meta.title,
    description: home.meta.description,
    images: [home.meta.ogImage],
  },
};

const cafeSchema = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: agencyName,
  url: siteUrl,
  logo: `${siteUrl}/favicon.svg`,
  description: home.meta.description,
  telephone: "(555) 234-5678",
  email: siteContent.footer.contactEmail,
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Brewery Lane",
    addressLocality: "[City]",
    addressRegion: "TX",
    postalCode: "75001",
    addressCountry: "US",
  },
  openingHours: ["Mo-Fr 06:00-20:00", "Sa-Su 07:00-21:00"],
  priceRange: "$",
  servesCuisine: "Coffee, pastries, light bites",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: home.faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cafeSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <WhyUsSection />
      <ProcessSection />
      <HoursLocationCard />
      <EventsSection />
      <FAQSection />
      <CTABanner content={home.ctaBanner} />
    </>
  );
}
