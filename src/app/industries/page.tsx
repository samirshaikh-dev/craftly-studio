import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Sparkles } from "lucide-react";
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

const TAILORED_BENEFITS = [
  {
    title: "Built Around How Buyers Enquire",
    description:
      "Factories need spec PDFs and quote forms; clinics need OPD timings and fast appointment requests. We shape every page around your real customers.",
    icon: Sparkles,
  },
  {
    title: "One-Tap WhatsApp & Calls",
    description:
      "Most local buyers visit on a phone. Your phone number, WhatsApp button, and enquiry form are always easy to reach.",
    icon: MessageCircle,
  },
  {
    title: "Found Locally on Google & Maps",
    description:
      "We structure your pages so people searching in Vapi, Daman, Silvassa, and Valsad find your business first.",
    icon: MapPin,
  },
];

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
              Get a clear, fast website designed around how your local customers actually check you out and send enquiries.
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
                href="/portfolio"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center bg-white/[0.06] hover:bg-white/[0.12] text-stone-100 border border-white/15 hover:border-white/25 px-8 py-4 rounded-full font-bold text-base md:text-lg transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse"
              >
                View Selected Work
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
      <section className="py-14 md:py-20 bg-bg-primary">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-strong mb-2">
              Industries We Serve
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-on-surface mb-3">
              Choose your industry
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
              Pick your business type to see what pages, enquiry tools, and local Google setup work best for you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRIES.map((industry, index) => (
              <Link
                key={industry.id}
                href={`/industries/${industry.slug}`}
                className="group p-6 md:p-7 bg-[#fffdf9] border border-outline rounded-2xl hover:border-accent/40 shadow-[0_4px_20px_rgba(28,25,23,0.03)] hover:shadow-[0_12px_30px_rgba(28,25,23,0.06)] hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-200 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent-soft text-accent-strong text-xs font-bold mb-4">
                    0{index + 1}
                  </span>
                  <h3 className="font-display text-xl font-bold text-on-surface mb-2.5 group-hover:text-accent-strong transition-colors">
                    {industry.name}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {industry.shortDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-strong mt-6">
                  See how we help
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Warm How We Tailor Every Site Strip */}
      <section className="py-14 md:py-16 bg-surface border-y border-outline/60">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="max-w-2xl mb-8 md:mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-strong mb-2">
              Tailored for Local Buyers
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-on-surface">
              What every industry website includes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TAILORED_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 md:p-7 bg-[#fffdf9] rounded-2xl border border-outline shadow-[0_4px_20px_rgba(28,25,23,0.03)]"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent-soft text-accent-strong flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-on-surface mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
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
        ctaLabel="Get Free Audit"
        ctaHref="/contact"
        secondaryLabel="View Selected Work"
        secondaryHref="/portfolio"
      />
    </>
  );
}
