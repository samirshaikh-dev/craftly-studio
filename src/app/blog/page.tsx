import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Rss } from "lucide-react";
import FaqSection from "@/components/sections/FaqSection";
import FinalCta from "@/components/sections/FinalCta";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo/metadata";
import { blogSchema, faqSchema, type FaqItem } from "@/lib/seo/schemas";
import { BLOG_POSTS } from "@/lib/blog/posts";
import BlogGrid, { type BlogPostSummary } from "./components/BlogGrid";

export const metadata: Metadata = buildMetadata({
  title: "Blog — Web, Local SEO & Growth Guides",
  description:
    "Practical guides on website costs, Google Maps rankings, local SEO, and AI automation — written for businesses in Vapi and South Gujarat.",
  path: "/blog",
});

const BLOG_FAQS: FaqItem[] = [
  {
    question: "Who are these guides written for?",
    answer:
      "They are written for business owners, clinic managers, and manufacturers in Vapi and South Gujarat who want clear answers on website pricing, Google Maps visibility, and online enquiries without technical jargon.",
  },
  {
    question: "Can you audit my current website based on these guides?",
    answer:
      "Yes. Request a free 15-minute audit and we will review your website speed, mobile usability, and Google Business Profile and send practical next steps.",
  },
  {
    question: "Do you handle the SEO and Google Maps setup for us?",
    answer:
      "Yes. Every website we build includes foundational local SEO, and we also offer dedicated Google Maps and search optimization packages.",
  },
];

export default function BlogPage() {
  const sortedPosts: BlogPostSummary[] = [...BLOG_POSTS]
    .sort(
      (a, b) =>
        new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime()
    )
    .map((post) => ({
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      datePublished: post.datePublished,
      readTime: post.readTime,
      takeaways: post.takeaways,
    }));

  return (
    <>
      <JsonLd data={blogSchema()} />
      <JsonLd data={faqSchema(BLOG_FAQS)} />

      {/* Compact Centred Hero */}
      <section className="pt-24 pb-12 md:pt-28 md:pb-14 bg-bg-inverse text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />
          <div className="absolute -bottom-24 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
          <div className="flex justify-center">
            <Breadcrumbs
              items={[{ label: "Blog", href: "/blog" }]}
              variant="light"
            />
          </div>
          <div className="max-w-3xl mx-auto mt-2">
            <h1 className="font-display text-4xl md:text-6xl font-extrabold mb-5 leading-tight text-balance">
              Practical web &amp; SEO guides for{" "}
              <span className="text-accent whitespace-nowrap">Vapi businesses</span>
            </h1>
            <p className="text-base md:text-xl text-stone-300 leading-relaxed mb-7 max-w-2xl mx-auto">
              Clear answers on website costs, Google Maps rankings, and getting more enquiries.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/contact"
                className="group w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-accent-strong hover:bg-[#bf3d14] active:scale-[0.98] text-white px-8 py-4 rounded-full font-bold text-base md:text-lg transition-all duration-200 shadow-lg shadow-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse"
              >
                Get Free Audit
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <a
                href="/feed.xml"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-white/[0.06] hover:bg-white/[0.12] text-stone-100 border border-white/15 hover:border-white/25 px-7 py-4 rounded-full font-semibold text-base md:text-lg transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse"
              >
                <Rss className="w-4 h-4 text-accent" />
                RSS Feed
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs md:text-sm text-stone-400 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Plain-English guides
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Vapi &amp; South Gujarat focus
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Free 48-hour site audit
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Articles Grid */}
      <section className="py-14 md:py-20 bg-bg-primary">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <BlogGrid posts={sortedPosts} />
        </div>
      </section>

      <FaqSection
        title="Guides & Audit FAQ"
        subtitle="How we turn these guides into real improvements for your business."
        faqs={BLOG_FAQS}
      />

      <FinalCta
        badge="Free Site Check"
        headline="Want us to check your website & Google listing?"
        description="Skip the guesswork. We'll review your speed, mobile layout, and local search visibility and send you clear next steps."
        ctaLabel="Get Free Audit"
        ctaHref="/contact"
        secondaryLabel="View Pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
