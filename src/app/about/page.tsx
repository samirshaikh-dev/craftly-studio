import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HeartHandshake, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import FaqSection from "@/components/sections/FaqSection";
import FinalCta from "@/components/sections/FinalCta";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { buildMetadata } from "@/lib/seo/metadata";
import JsonLd from "@/components/seo/JsonLd";
import { aboutPageSchema, faqSchema, personSchema, type FaqItem } from "@/lib/seo/schemas";
import { NEARBY_LOCATIONS } from "@/lib/seo/constants";

export const metadata: Metadata = buildMetadata({
  title: "About Us — Web Development Agency in Vapi, Gujarat",
  description:
    "Craftly Studio is a web development studio based in Vapi, Gujarat. We build fast, mobile-friendly websites and local SEO systems for businesses in Vapi, Daman, Silvassa & Valsad.",
  path: "/about",
  keywords: [
    "about Craftly Studio",
    "web development agency Vapi",
    "digital agency Gujarat",
    "website company Vapi",
    "Vapi web developers",
    "web design team Vapi",
    "our story Craftly Studio",
    "trusted web developer Vapi",
  ],
});

const PRINCIPLES = [
  {
    title: "Local & Easy to Reach",
    description:
      "Based right here in Vapi. You speak directly with the person building your website—in person across Vapi GIDC, Daman, or Silvassa, or on WhatsApp.",
    icon: HeartHandshake,
  },
  {
    title: "Built for Phones & Speed",
    description:
      "Most local buyers check your website on a phone. We build fast, uncluttered pages where calling or messaging you takes just one tap.",
    icon: Sparkles,
  },
  {
    title: "Clear Scope & Full Ownership",
    description:
      "You get a fixed quote before we start, review the live preview before launch, and own 100% of your website name, hosting account, and files.",
    icon: ShieldCheck,
  },
];

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Free 48-Hour Audit",
    description:
      "Share your current site or idea. Within 48 hours, we send clear, practical next steps and a fixed quote—no pressure.",
  },
  {
    step: "02",
    title: "Preview Before You Finalize",
    description:
      "Pay 40% to start, then test a private live preview on your phone. You approve the design before the next milestone.",
  },
  {
    step: "03",
    title: "Launch & Ongoing Care",
    description:
      "Final 20% is due only when your site goes live. Everything stays in your name, with 30–60 days of free post-launch help.",
  },
];

const ABOUT_FAQS: FaqItem[] = [
  {
    question: "Where is Craftly Studio located, and can we meet in person?",
    answer:
      "We are based in Vapi, Gujarat (396191) and regularly meet business owners in person across Vapi GIDC, Daman, Silvassa, and Valsad Monday to Saturday, 9 AM to 6 PM.",
  },
  {
    question: "Who actually builds my website?",
    answer:
      "You work directly with the person designing and building your website—no middlemen or outsourced support queues.",
  },
  {
    question: "Do I own my domain, hosting, and website?",
    answer:
      "Yes, 100%. Your website name, hosting account, and all project files are set up in your business name so you are never locked in.",
  },
  {
    question: "How do we communicate during a project?",
    answer:
      "We keep things simple with WhatsApp updates, quick phone calls, and a live preview link you can check on your phone at every milestone.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutPageSchema()} />
      <JsonLd data={personSchema()} />
      <JsonLd data={faqSchema(ABOUT_FAQS)} />

      {/* Compact Centred Hero */}
      <section className="pt-24 pb-12 md:pt-28 md:pb-14 bg-bg-inverse text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />
          <div className="absolute -bottom-24 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
          <div className="flex justify-center">
            <Breadcrumbs items={[{ label: "About", href: "/about" }]} variant="light" />
          </div>
          <div className="max-w-3xl mx-auto mt-2">
            <h1 className="font-display text-4xl md:text-6xl font-extrabold mb-5 text-balance leading-tight">
              A local web team in Vapi built for{" "}
              <span className="text-accent whitespace-nowrap">real enquiries</span>.
            </h1>
            <p className="text-base md:text-xl text-stone-300 leading-relaxed mb-7 max-w-2xl mx-auto">
              We help manufacturers, clinics, and local businesses in Vapi, Daman, and Silvassa turn slow sites into fast ones that bring calls.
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
                Based in Vapi, Gujarat
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                In-person meetings
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                100% ownership
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-14 md:py-20 bg-bg-primary">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-accent-strong mb-3">
                Why We Started
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-on-surface mb-5">
                Built for local businesses, not generic templates.
              </h2>
              <p className="text-base md:text-lg text-on-surface-variant mb-5 leading-relaxed">
                Craftly Studio started in Vapi after seeing too many strong local businesses—factories in GIDC, clinics, hotels, and service firms—stuck with slow websites that didn&apos;t work on phones or bring in enquiries.
              </p>
              <p className="text-base md:text-lg text-on-surface-variant leading-relaxed">
                Instead of selling bloated templates or confusing retainers, we work directly with business owners to build clean, fast websites with clear pricing, honest timelines, and straightforward support after launch.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-outline bg-[#fffdf9] p-3 shadow-[0_12px_36px_rgba(28,25,23,0.05)]">
                <div className="aspect-[1200/630] bg-[#110f0e] rounded-2xl overflow-hidden relative">
                  <Image
                    src="/craftly-studio-digital-agency-vapi-gujarat.jpg"
                    alt="Craftly Studio - Web Development Agency in Vapi, Gujarat"
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work / Principles */}
      <section className="py-14 md:py-20 bg-surface border-y border-outline/60">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-strong mb-2">
              How We Work
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
              Why Local Businesses Work With Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-7 bg-[#fffdf9] rounded-2xl border border-outline hover:border-accent/35 shadow-[0_4px_20px_rgba(28,25,23,0.03)] hover:shadow-[0_10px_28px_rgba(28,25,23,0.06)] transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent-soft text-accent-strong flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-on-surface mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Win-Feel Next-Step Clarity */}
          <div className="mt-10 rounded-3xl border border-outline bg-[#fffdf9] p-6 md:p-8 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-strong mb-5">
              What Happens After You Reach Out
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {JOURNEY_STEPS.map((item) => (
                <div key={item.step} className="flex items-start gap-3.5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent-soft text-accent-strong text-xs font-bold shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-on-surface mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Area Strip */}
      <section className="py-12 md:py-14 bg-bg-primary">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="rounded-3xl border border-outline bg-[#fffdf9] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-strong mb-2">
                <span className="w-7 h-7 rounded-lg bg-accent-soft flex items-center justify-center">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                Areas We Serve In Person
              </div>
              <p className="text-sm md:text-base text-on-surface-variant">
                Available Monday to Saturday, 9:00 AM &ndash; 6:00 PM across South Gujarat:
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {NEARBY_LOCATIONS.slice(0, 6).map((loc) => (
                  <span
                    key={loc}
                    className="px-3.5 py-1.5 rounded-full bg-surface border border-outline text-xs font-semibold text-on-surface"
                  >
                    {loc}
                  </span>
                ))}
              </div>
            </div>
            <Link
              href="/contact"
              className="group w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-accent-strong hover:bg-[#bf3d14] active:scale-[0.98] text-white px-7 py-3.5 rounded-full font-bold text-sm md:text-base transition-all duration-200 shadow-sm shadow-accent/20 shrink-0 self-start md:self-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              Get Free Audit
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <FaqSection
        title="About Working With Us"
        subtitle="Direct answers on where we work, who builds your site, and what you own."
        faqs={ABOUT_FAQS}
      />

      <FinalCta
        badge="Meet the Team in Vapi"
        headline="Prefer to talk in person before starting?"
        description="We meet business owners across Vapi GIDC, Daman, and Silvassa Monday to Saturday — or we can review your site over a quick call."
        ctaLabel="Get Free Audit"
        ctaHref="/contact"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
        trustItems={["Based in Vapi, Gujarat", "Mon–Sat 9 AM – 6 PM", "Direct Team Access"]}
      />
    </>
  );
}
