import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import FinalCta from "@/components/sections/FinalCta";
import { buildMetadata } from "@/lib/seo/metadata";
import { SERVICES, INDUSTRIES } from "@/lib/seo/constants";
import { BLOG_POSTS } from "@/lib/blog/posts";

export const metadata: Metadata = buildMetadata({
  title: "Sitemap",
  description:
    "Browse all pages available on Craftly Studio. Find our services, industries, blog, portfolio, and more.",
  path: "/sitemap",
});

const mainPages = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "Work", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Mission", href: "/mission" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/terms#privacy" },
  { label: "Refund & Cancellation Policy", href: "/refund-policy" },
];

export default function SitemapPage() {
  return (
    <>
      <section className="pt-24 pb-12 md:pt-28 md:pb-14 bg-bg-inverse text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />
          <div className="absolute -bottom-24 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
          <div className="flex justify-center">
            <Breadcrumbs items={[{ label: "Sitemap", href: "/sitemap" }]} variant="light" />
          </div>
          <div className="max-w-3xl mx-auto mt-2">
            <h1 className="font-display text-4xl md:text-6xl font-extrabold mb-4 text-balance leading-tight">
              Sitemap
            </h1>
            <p className="text-base md:text-xl text-stone-300 max-w-2xl mx-auto leading-relaxed">
              Browse all pages available on Craftly Studio.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="space-y-16">
            <div>
              <h2 className="font-display text-2xl font-bold mb-6 text-accent">
                Main Pages
              </h2>
              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {mainPages.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      className="block p-4 rounded-xl border border-outline hover:border-accent hover:bg-surface transition-all text-on-surface font-medium"
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold mb-6 text-accent">
                Services
              </h2>
              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="block p-4 rounded-xl border border-outline hover:border-accent hover:bg-surface transition-all text-on-surface font-medium"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold mb-6 text-accent">
                Industries
              </h2>
              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {INDUSTRIES.map((industry) => (
                  <li key={industry.id}>
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="block p-4 rounded-xl border border-outline hover:border-accent hover:bg-surface transition-all text-on-surface font-medium"
                    >
                      {industry.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold mb-6 text-accent">
                Blog Posts
              </h2>
              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {BLOG_POSTS.map((post) => (
                  <li key={post.id}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block p-4 rounded-xl border border-outline hover:border-accent hover:bg-surface transition-all text-on-surface font-medium"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FinalCta
        badge="Need Help Finding Something?"
        headline="Looking for a specific service or quote?"
        description="Send us a quick message with what you're trying to build and we'll point you in the right direction."
        ctaLabel="Contact Us"
        ctaHref="/contact"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}
