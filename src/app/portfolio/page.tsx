import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PortfolioSection from "@/components/sections/PortfolioSection";
import FaqSection from "@/components/sections/FaqSection";
import FinalCta from "@/components/sections/FinalCta";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, type FaqItem } from "@/lib/seo/schemas";

export const metadata: Metadata = buildMetadata({
  title: "Work & Concept Demos — Website Portfolio in Vapi",
  description:
    "Explore website concepts and builds by Craftly Studio in Vapi, Gujarat — designed for manufacturing companies, clinics, and local businesses.",
  path: "/portfolio",
  keywords: [
    "web development portfolio Vapi",
    "website design examples Gujarat",
    "Craftly Studio work",
    "website demos Vapi",
    "manufacturing website examples Vapi",
    "clinic website examples Vapi",
  ],
});

const PORTFOLIO_FAQS: FaqItem[] = [
  {
    question: "Are these real client projects or concept demos?",
    answer:
      "The builds shown here are clearly labelled concept demos. We use them to show how we structure fast mobile pages, product catalogs, and WhatsApp enquiry flows without inventing fake client metrics.",
  },
  {
    question: "Can you customize a layout for my business?",
    answer:
      "Yes. Every website we build is designed around your actual products, services, photos, and customer enquiry flow—never a copy-pasted template.",
  },
  {
    question: "How long does it take to build a site like these demos?",
    answer:
      "A standard 5-page business website takes 1 to 2 weeks, and a multi-page catalog or clinic site takes 2 to 4 weeks from kickoff to launch.",
  },
  {
    question: "Do I get to review the design before it goes live?",
    answer:
      "Always. You review the live preview link on your phone and desktop and approve every page before we connect your domain.",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={faqSchema(PORTFOLIO_FAQS)} />
      <section className="pt-24 pb-12 md:pt-28 md:pb-14 bg-bg-inverse text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />
          <div className="absolute -bottom-24 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
          <div className="flex justify-center">
            <Breadcrumbs items={[{ label: "Work", href: "/portfolio" }]} variant="light" />
          </div>
          <div className="max-w-3xl mx-auto mt-2">
            <h1 className="font-display text-4xl md:text-6xl font-extrabold mb-5 leading-tight text-balance">
              Built for{" "}
              <span className="text-accent whitespace-nowrap">more enquiries</span>.
            </h1>
            <p className="text-base md:text-xl text-stone-300 leading-relaxed mb-7 max-w-2xl mx-auto">
              Concept demos showing how we structure websites for manufacturers, clinics, and local businesses in Vapi.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <Link
                href="/contact"
                className="group w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-accent-strong hover:bg-[#bf3d14] active:scale-[0.98] text-white px-8 py-4 rounded-full font-bold text-base md:text-lg transition-all duration-200 shadow-lg shadow-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse"
              >
                Get Free Audit
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center bg-white/[0.06] hover:bg-white/[0.12] text-stone-100 border border-white/15 hover:border-white/25 px-8 py-4 rounded-full font-bold text-base md:text-lg transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse"
              >
                Explore Services
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs md:text-sm text-stone-400 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Honest concept demos
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Custom-built for your business
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                No obligation
              </span>
            </div>
          </div>
        </div>
      </section>

      <PortfolioSection />

      <FaqSection
        title="Questions About Our Work"
        subtitle="How our concept demos translate into a custom website for your business."
        faqs={PORTFOLIO_FAQS}
      />

      <FinalCta
        badge="Custom Build"
        headline="Want a website like these demos for your business?"
        description="We design and build every site around your products, services, and WhatsApp enquiry flow — never a generic template."
        ctaLabel="Get Free Audit"
        ctaHref="/contact"
        secondaryLabel="View Pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
