import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import FaqSection from "@/components/sections/FaqSection";
import FinalCta from "@/components/sections/FinalCta";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, pricingOfferCatalogSchema, type FaqItem } from "@/lib/seo/schemas";
import PricingCards, { type PricingPlan } from "./components/PricingCards";
import PlanComparison from "./components/PlanComparison";

export const metadata: Metadata = buildMetadata({
  title: "Website Development & Software Pricing in Vapi, Gujarat",
  description:
    "Transparent pricing for custom website development, e-commerce, and business software in Vapi, Gujarat. No hidden fees. Starting from ₹15,000.",
  path: "/pricing",
  keywords: [
    "website development cost Vapi",
    "web design price Vapi",
    "website development packages Gujarat",
    "custom software development cost Vapi GIDC",
    "ecommerce website cost Gujarat",
    "affordable website development Vapi",
    "how much does a website cost in Vapi",
    "web agency pricing Gujarat",
  ],
});

const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter Website",
    price: "₹15,000",
    period: "one-time",
    description:
      "Ideal for clinics, consultants, and local businesses launching a clean, trustworthy website.",
    delivery: "1 to 2 weeks",
    features: [
      "Up to 5 pages (Home, About, Services, Work, Contact)",
      "Works smoothly on phones, tablets, and desktops",
      "Fast loading and padlock (HTTPS) security",
      "Enquiry form and one-tap WhatsApp chat button",
      "Setup so local customers find you on Google & Maps",
      "30 days of free help and fixes after launch",
    ],
    popular: false,
    cta: "Choose Starter",
  },
  {
    id: "growth",
    name: "Growth & Business Hub",
    price: "₹45,000",
    period: "one-time",
    description:
      "Built for Vapi GIDC manufacturers, multi-service clinics, and growing regional brands.",
    delivery: "2 to 4 weeks",
    features: [
      "Custom multi-page website tailored to your business",
      "Simple dashboard to update photos, offers, and posts",
      "Product catalog with downloadable brochures & spec PDFs",
      "Visitor & enquiry tracking so you see what brings leads",
      "Enquiries sent straight to your email and saved safely",
      "60 days of free updates and support after launch",
    ],
    popular: true,
    cta: "Get Free Audit & Quote",
  },
  {
    id: "custom",
    name: "E-Commerce & Custom App",
    price: "₹95,000+",
    period: "custom scope",
    description:
      "Online stores, B2B wholesale portals, custom CRMs, and automated business workflows.",
    delivery: "4 to 8 weeks",
    features: [
      "Custom online store, booking system, or business portal",
      "Accept UPI, cards, and netbanking via Razorpay or Stripe",
      "Separate logins for admin, staff, and customers",
      "Automatic WhatsApp & email alerts for orders and leads",
      "Stock tracking, billing, or custom quote requests",
      "Priority support and regular check-ins as you grow",
    ],
    popular: false,
    cta: "Discuss Custom Scope",
  },
];

const PRICING_FAQS: FaqItem[] = [
  {
    question: "How much does a website cost in Vapi, Gujarat?",
    answer:
      "Starter business websites begin at ₹15,000. Multi-page corporate and manufacturing websites with a CMS start at ₹45,000, while e-commerce stores and custom web applications start at ₹95,000 depending on scope.",
  },
  {
    question: "Why choose a custom build over a ₹5,000 template?",
    answer:
      "Cheap templates rely on heavy plugins that load slowly on mobile, break during updates, and struggle to rank on Google. We build clean, fast websites tailored to your business so visitors actually stay and enquire.",
  },
  {
    question: "Are there any hidden recurring fees?",
    answer:
      "No. You own your domain, hosting account, and source code 100%. Standard hosting has zero markup from us, and monthly maintenance plans are completely optional.",
  },
  {
    question: "How do payment milestones work?",
    answer:
      "Every project follows a simple 40 / 40 / 20 schedule: 40% to kick off, 40% when you approve the design and staging preview, and the final 20% only when your website goes live.",
  },
  {
    question: "Do you meet in person in Vapi GIDC?",
    answer:
      "Yes. We regularly meet business owners and clinic teams in person across Vapi GIDC, Daman, Silvassa, and Valsad.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={pricingOfferCatalogSchema([
          {
            name: "Starter Website",
            description:
              "Ideal for clinics, consultants, and local businesses launching a clean, trustworthy website.",
            priceInr: 15000,
          },
          {
            name: "Growth & Business Hub",
            description:
              "Built for Vapi GIDC manufacturers, multi-service clinics, and growing regional brands.",
            priceInr: 45000,
          },
          {
            name: "E-Commerce & Custom App",
            description:
              "Online stores, B2B wholesale portals, custom CRMs, and automated business workflows.",
            priceInr: 95000,
            isStartingFrom: true,
          },
        ])}
      />
      <JsonLd data={faqSchema(PRICING_FAQS)} />

      {/* Compact Centred Hero */}
      <section className="pt-24 pb-12 md:pt-28 md:pb-14 bg-bg-inverse text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />
          <div className="absolute -bottom-24 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
          <div className="flex justify-center">
            <Breadcrumbs items={[{ label: "Pricing", href: "/pricing" }]} variant="light" />
          </div>
          <div className="max-w-3xl mx-auto mt-2">
            <h1 className="font-display text-4xl md:text-6xl font-extrabold mb-5 text-balance leading-tight">
              Clear pricing for websites that{" "}
              <span className="text-accent whitespace-nowrap">bring enquiries</span>.
            </h1>
            <p className="text-base md:text-xl text-stone-300 leading-relaxed mb-7 max-w-2xl mx-auto">
              Fixed-scope packages built for Vapi and South Gujarat businesses with zero hidden fees.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs md:text-sm text-stone-400 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                40 / 40 / 20 milestone billing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                100% domain &amp; code ownership
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Free 15-min audit
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Pricing Cards */}
      <PricingCards plans={PRICING_PLANS} />

      {/* Warm Plan Comparison ("Best fit for you") */}
      <PlanComparison />

      {/* FAQs (2-column layout) */}
      <FaqSection
        title="Pricing Questions"
        subtitle="Direct answers on cost, payment milestones, and what you own."
        faqs={PRICING_FAQS}
      />

      <FinalCta
        badge="Not Sure Which Plan Fits?"
        headline="Get a fixed quote before you commit."
        description="Tell us what you need on a quick 15-minute call or WhatsApp chat. We'll recommend the right package and share an exact timeline."
        ctaLabel="Request a Fixed Quote"
        ctaHref="/contact"
        secondaryLabel="View Concept Demos"
        secondaryHref="/portfolio"
        trustItems={["40 / 40 / 20 Milestone Billing", "100% Ownership", "No Hidden Fees"]}
      />
    </>
  );
}
