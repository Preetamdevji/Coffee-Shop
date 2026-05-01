import type { Metadata } from "next";
import Link from "next/link";
import { CTABanner, MenuSection } from "@/components/sections";
import { FadeIn } from "@/components/ui/FadeIn";
import { siteContent } from "@/content/site-content";

const { menu, agencyName, siteUrl } = siteContent;

export const metadata: Metadata = {
  title: menu.meta.title,
  description: menu.meta.description,
  alternates: { canonical: `${siteUrl}/menu` },
  openGraph: {
    title: menu.meta.title,
    description: menu.meta.description,
    url: `${siteUrl}/menu`,
    images: [{ url: menu.meta.ogImage, width: 1200, height: 630, alt: agencyName }],
  },
  twitter: {
    title: menu.meta.title,
    description: menu.meta.description,
    images: [menu.meta.ogImage],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Menu", item: `${siteUrl}/menu` },
  ],
};

export default function MenuPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="relative py-20 lg:py-28 overflow-hidden"
        aria-labelledby="menu-hero-heading"
      >
        <div
          className="absolute inset-x-0 top-0 h-[400px] pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(124,45,18,0.06) 0%, transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
              <li>
                <Link
                  href="/"
                  className="hover:text-[var(--color-brand-primary)] transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[var(--color-text-body)]" aria-current="page">
                Menu
              </li>
            </ol>
          </nav>

          <FadeIn className="max-w-[720px]">
            <h1
              id="menu-hero-heading"
              className="text-brand-gradient [font-family:var(--font-heading)] font-bold mb-6"
            >
              {menu.hero.headline}
            </h1>
            <p className="text-lg text-[var(--color-text-body)] leading-relaxed">
              {menu.hero.subheadline}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Menu categories ───────────────────────────────────────────────── */}
      <MenuSection categories={menu.categories} />

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <CTABanner content={menu.ctaBanner} />
    </>
  );
}
