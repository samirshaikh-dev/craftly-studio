import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import FaqSection from "@/components/sections/FaqSection";
import FinalCta from "@/components/sections/FinalCta";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, industriesHubSchema, type FaqItem } from "@/lib/seo/schemas";
import { INDUSTRIES } from "@/lib/seo/constants";

export const metadata: Metadata = buildMetadata({
  title: "Industries We Serve in Vapi & Gujarat",
  description:
    "Custom websites, local SEO, and digital solutions tailored for manufacturing, healthcare clinics, restaurants, hotels, real estate, education, CA firms, and interior designers in Vapi & South Gujarat.",
  path: "/industries",
});

const INDUSTRIES_HUB_FAQS: FaqItem[] = [
  {
    question: "Do you build websites for industries not listed here?",
    answer:
      "Yes. While we have dedicated pages for manufacturing, clinics, hospitality, real estate, education, CA firms, and interior designers, we build custom websites for any local or B2B business in Vapi, Daman, Silvassa, and Valsad.",
  },
  {
    question: "How do you tailor a website for my specific industry?",
    answer:
      "We start by mapping how your buyers actually enquire—for example, B2B spec PDFs and RFQ forms for Vapi GIDC factories, or OPD timings and one-tap WhatsApp booking for clinics.",
  },
  {
    question: "Can you integrate WhatsApp, catalogs, or booking forms?",
    answer:
      "Yes. Every industry build can include direct WhatsApp enquiry routing, downloadable product catalogs, appointment request forms, and Google Maps optimization.",
  },
  {
    question: "How much does an industry-specific website cost?",
    answer:
      "A clean 5-page business website starts at ₹15,000, multi-page corporate or catalog sites start at ₹45,000, and custom portals start at ₹95,000+. You get a fixed quote before we start.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={industriesHubSchema(INDUSTRIES)} />
      <JsonLd data={faqSchema(INDUSTRIES_HUB_FAQS)} />

      {/* Compact Centred Hero */}
      <section className="pt-24 pb-12 md:pt-28 md:pb-14 bg-bg-inverse text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />
          <div className="absolute -bottom-24 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
          <div className="flex justify-center">
            <Breadcrumbs
              items={[{ label: "Industries", href: "/industries" }]}
              variant="light"
            />
          </div>

          <div className="max-w-3xl mx-auto mt-2">
            <h1 className="font-display text-4xl md:text-6xl font-extrabold mb-5 leading-tight text-balance">
              Websites built for{" "}
              <span className="text-accent whitespace-nowrap">your industry</span>{" "}
              in Vapi
            </h1>
            <p className="text-base md:text-xl text-stone-300 leading-relaxed mb-7 max-w-2xl mx-auto">
              Get a website that helps the right customers find you and send enquiries.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 bg-accent-strong hover:bg-[#bf3d14] active:scale-[0.98] text-white px-8 py-4 rounded-full font-bold text-base md:text-lg transition-all duration-200 shadow-lg shadow-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse"
              >
                Book Free Audit
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center bg-white/[0.06] hover:bg-white/[0.12] text-stone-100 border border-white/15 hover:border-white/25 px-8 py-4 rounded-full font-bold text-base md:text-lg transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse"
              >
                View Concept Demos
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs md:text-sm text-stone-400 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Local Vapi &amp; GIDC expertise
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Quote in 48h
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                No obligation
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-12 md:py-16 bg-bg-primary">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
              Choose your industry
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRIES.map((industry, index) => (
              <Link
                key={industry.id}
                href={`/industries/${industry.slug}`}
                className="group p-6 md:p-7 bg-[#fffdf9] border border-outline rounded-2xl hover:border-accent/40 shadow-[0_4px_20px_rgba(28,25,23,0.03)] transition-colors flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div>
                  <span className="text-xs font-bold font-mono text-accent-strong block mb-2">
                    0{index + 1}
                  </span>
                  <h3 className="font-display text-xl font-bold text-on-surface mb-2.5 group-hover:text-accent-strong transition-colors">
                    {industry.name}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {industry.shortDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-strong mt-5">
                  View solutions
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        title="Industry Website FAQ"
        subtitle="Common questions about tailored websites for businesses in Vapi & South Gujarat."
        faqs={INDUSTRIES_HUB_FAQS}
      />

      <FinalCta
        badge="Built for Your Sector"
        headline="Don't see your exact business type listed?"
        description="Whether you run a factory, clinic, hotel, or local service in Vapi, we build custom websites around how your customers actually enquire."
        ctaLabel="Book Free Audit"
        ctaHref="/contact"
        secondaryLabel="View Concept Demos"
        secondaryHref="/portfolio"
      />
    </>
  );
}
