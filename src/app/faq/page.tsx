import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import FaqSection from "@/components/sections/FaqSection";
import FinalCta from "@/components/sections/FinalCta";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, type FaqItem } from "@/lib/seo/schemas";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions — Web Design, Pricing & SEO in Vapi",
  description:
    "Clear answers about Craftly Studio's website development pricing, timelines, 40/40/20 milestones, domain ownership, SEO, and local meetings in Vapi, Gujarat.",
  path: "/faq",
  keywords: [
    "Craftly Studio FAQ",
    "website development FAQ Vapi",
    "how much does a website cost in Vapi",
    "web design timeline Gujarat",
    "website ownership and hosting FAQ",
  ],
});

const PRICING_AND_OWNERSHIP_FAQS: FaqItem[] = [
  {
    question: "How much does a website cost in Vapi, Gujarat?",
    answer:
      "Starter business websites begin at ₹15,000. Multi-page corporate and manufacturing websites with an easy-to-edit dashboard start at ₹45,000, while e-commerce stores and custom web applications start at ₹95,000 depending on scope.",
  },
  {
    question: "How do payment milestones work?",
    answer:
      "Every project follows a simple 40 / 40 / 20 schedule: 40% to kick off, 40% when you approve the design and staging preview, and the final 20% only when your website goes live.",
  },
  {
    question: "Are there any hidden recurring fees?",
    answer:
      "No. You own your domain, hosting account, and source code 100%. Standard hosting has zero markup from us, and monthly maintenance plans are completely optional.",
  },
  {
    question: "Why choose a custom build over a ₹5,000 template?",
    answer:
      "Cheap templates rely on heavy plugins that load slowly on mobile, break during updates, and struggle to rank on Google. We build clean, fast websites tailored to your business so visitors actually stay and enquire.",
  },
];

const PROCESS_AND_TIMELINE_FAQS: FaqItem[] = [
  {
    question: "How long does it take to build and launch a website?",
    answer:
      "Starter websites typically launch in 1 to 2 weeks. Growth & Business Hub websites take 2 to 4 weeks, and custom e-commerce or web application builds take 4 to 8 weeks depending on integrations and content readiness.",
  },
  {
    question: "What do you need from me to get started?",
    answer:
      "Just your business overview, logo or brand colors if you have them, and basic details about your services or products. If you don't have website copy or photos ready, we help structure and write clear, conversion-focused content.",
  },
  {
    question: "Will I be able to edit text, photos, or products myself?",
    answer:
      "Yes. On Growth & Business Hub and custom builds, we include a simple admin dashboard so your team can update photos, blog posts, offers, and product catalogs without touching any code.",
  },
  {
    question: "Can I see the website before it goes live?",
    answer:
      "Always. You get a private staging preview link to test on your phone and desktop and request revisions before we launch on your domain.",
  },
];

const SEO_AND_SUPPORT_FAQS: FaqItem[] = [
  {
    question: "Will my website be set up to rank on Google?",
    answer:
      "Yes. Every website is built with fast Core Web Vitals, clean heading structure, mobile-first layouts, local schema markup, and Google Business Profile alignment so customers in Vapi, Daman, Silvassa, and Valsad can find you.",
  },
  {
    question: "What happens after the website launches?",
    answer:
      "Starter plans include 30 days of free post-launch fixes, and Growth plans include 60 days of free updates and support. After that, you can either manage it yourself, reach out for occasional updates, or choose an optional care plan.",
  },
  {
    question: "Do you meet in person in Vapi GIDC?",
    answer:
      "Yes. We are based in Vapi, Gujarat (396191) and regularly meet business owners, factory directors, and clinic teams in person across Vapi GIDC, Daman, Silvassa, and Valsad.",
  },
  {
    question: "How does the free website audit work?",
    answer:
      "Share your website URL (or tell us what you want to build) via our contact form or WhatsApp. We review your speed, mobile usability, and enquiry flow and send clear next steps within 48 hours—with zero obligation.",
  },
];

const ALL_FAQS: FaqItem[] = [
  ...PRICING_AND_OWNERSHIP_FAQS,
  ...PROCESS_AND_TIMELINE_FAQS,
  ...SEO_AND_SUPPORT_FAQS,
];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(ALL_FAQS)} />

      {/* Compact Centred Hero */}
      <section className="pt-24 pb-12 md:pt-28 md:pb-14 bg-bg-inverse text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />
          <div className="absolute -bottom-24 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
          <div className="flex justify-center">
            <Breadcrumbs items={[{ label: "FAQ", href: "/faq" }]} variant="light" />
          </div>
          <div className="max-w-3xl mx-auto mt-2">
            <h1 className="font-display text-4xl md:text-6xl font-extrabold mb-5 text-balance leading-tight">
              Frequently Asked{" "}
              <span className="text-accent whitespace-nowrap">Questions</span>
            </h1>
            <p className="text-base md:text-xl text-stone-300 leading-relaxed mb-7 max-w-2xl mx-auto">
              Straightforward answers on pricing, timelines, ownership, and how we work with businesses in Vapi and South Gujarat.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs md:text-sm text-stone-400 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Fixed-scope pricing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                100% client ownership
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                In-person meetings in Vapi
              </span>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        title="Pricing & Ownership"
        subtitle="Clear answers on investment, 40/40/20 milestones, and what you own."
        faqs={PRICING_AND_OWNERSHIP_FAQS}
      />

      <FaqSection
        title="Process & Timelines"
        subtitle="How we go from first conversation to a live, fast website."
        faqs={PROCESS_AND_TIMELINE_FAQS}
      />

      <FaqSection
        title="SEO, Support & Local Meetings"
        subtitle="What happens after launch and how we support local businesses."
        faqs={SEO_AND_SUPPORT_FAQS}
      />

      <FinalCta
        badge="Still Have a Question?"
        headline="Get a free website audit & clear next steps."
        description="Tell us what you need on a quick call or WhatsApp message. We'll review your goals and reply within 48 hours."
        ctaLabel="Get Free Audit"
        ctaHref="/contact"
        secondaryLabel="View Pricing"
        secondaryHref="/pricing"
        trustItems={["No Obligation", "Clear Scope in 48h", "100% Ownership"]}
      />
    </>
  );
}
