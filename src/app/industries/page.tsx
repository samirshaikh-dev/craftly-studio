import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import FinalCta from "@/components/sections/FinalCta";
import { buildMetadata } from "@/lib/seo/metadata";
import { industriesHubSchema } from "@/lib/seo/schemas";
import { INDUSTRIES } from "@/lib/seo/constants";

export const metadata: Metadata = buildMetadata({
  title: "Industries We Serve in Vapi & Gujarat",
  description:
    "Custom websites, local SEO, and digital solutions tailored for manufacturing, healthcare clinics, restaurants, hotels, real estate, education, CA firms, and interior designers in Vapi & South Gujarat.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={industriesHubSchema(INDUSTRIES)} />

      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-bg-inverse text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />
          <div className="absolute -bottom-24 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <Breadcrumbs
            items={[{ label: "Industries", href: "/industries" }]}
            variant="light"
          />
          <div className="max-w-3xl mt-4">
            <p className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
              Industries
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-extrabold mb-6 leading-tight text-balance">
              Websites tailored for{" "}
              <span className="text-accent">your industry</span> in Vapi &amp; Gujarat.
            </h1>
            <p className="text-lg md:text-xl text-stone-300 leading-relaxed mb-8">
              Every sector converts differently. Explore how we build fast, trustworthy websites and enquiry flows for the businesses that power South Gujarat.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 bg-accent-strong hover:bg-[#bf3d14] active:scale-[0.98] text-white px-8 py-4 rounded-full font-bold text-base md:text-lg transition-all duration-200 shadow-lg shadow-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse"
              >
                Get Free Audit
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center bg-white/[0.06] hover:bg-white/[0.12] text-stone-100 border border-white/15 hover:border-white/25 px-8 py-4 rounded-full font-bold text-base md:text-lg transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse"
              >
                View Concept Demos
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs md:text-sm text-stone-400 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Local Vapi &amp; GIDC expertise
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Fixed-scope quote in 48h
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Zero obligation
              </span>
            </div>
          </div>

          {/* Cross-links to Services, Pricing & Guides */}
          <div className="mt-10 rounded-2xl border border-outline bg-surface/70 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-sm md:text-base text-on-surface font-medium">
              Want to compare packages or read our local guides first?
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm font-bold">
              <Link href="/services" className="text-accent-strong hover:underline">
                All Services &rarr;
              </Link>
              <Link href="/pricing" className="text-accent-strong hover:underline">
                Pricing &amp; Plans &rarr;
              </Link>
              <Link href="/blog" className="text-accent-strong hover:underline">
                Local SEO Guides &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-14 md:py-20 bg-bg-primary">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-strong mb-2">
              Sectors We Serve
            </p>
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

          {/* Cross-links to Services, Pricing & Guides */}
          <div className="mt-10 rounded-2xl border border-outline bg-surface/70 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-sm md:text-base text-on-surface font-medium">
              Want to compare packages or read our local guides first?
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm font-bold">
              <Link href="/services" className="text-accent-strong hover:underline">
                All Services &rarr;
              </Link>
              <Link href="/pricing" className="text-accent-strong hover:underline">
                Pricing &amp; Plans &rarr;
              </Link>
              <Link href="/blog" className="text-accent-strong hover:underline">
                Local SEO Guides &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
