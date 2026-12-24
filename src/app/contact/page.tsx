import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Lock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContactForm from "@/components/forms/ContactForm";
import FaqSection from "@/components/sections/FaqSection";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { contactPageSchema, faqSchema, type FaqItem } from "@/lib/seo/schemas";
import { buildMetadata } from "@/lib/seo/metadata";
import { BUSINESS_INFO } from "@/lib/seo/constants";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us — Web Development Agency in Vapi, Gujarat",
  description:
    "Contact Craftly Studio for website development, SEO & digital solutions in Vapi, Gujarat. Get a free website audit and fixed quote.",
  path: "/contact",
  keywords: [
    "contact web developer Vapi",
    "hire website developer Gujarat",
    "web development quote Vapi",
    "Craftly Studio contact",
    "website company Vapi phone",
    "get in touch Craftly Studio",
    "free website consultation Vapi",
    "request website quote Gujarat",
    "discuss project web agency Vapi",
    "talk to web designer Vapi",
    "website developer email Vapi",
    "Vapi web developer whatsapp",
    "work with Craftly Studio",
  ],
});

const NEXT_STEPS = [
  {
    step: "01",
    title: "We review your site or goals",
    description: "We look at speed, mobile usability, and where enquiries drop off.",
  },
  {
    step: "02",
    title: "Quick 15-minute call or WhatsApp",
    description: "A friendly chat to understand your customers and timeline.",
  },
  {
    step: "03",
    title: "Clear next steps within 48 hours",
    description: "You receive a plain-English plan and fixed quote—no pressure.",
  },
];

const CONTACT_FAQS: FaqItem[] = [
  {
    question: "What happens after I submit the form?",
    answer:
      "We review your current website or project goals, reply within 24 hours, and schedule a 15-minute call or WhatsApp chat before sending a fixed-scope quote within 48 hours.",
  },
  {
    question: "Is the website audit really free?",
    answer:
      "Yes, 100% free with zero obligation. We'll point out what is slowing down your site or costing you enquiries so you can decide your next step.",
  },
  {
    question: "Can we meet in person in Vapi GIDC?",
    answer:
      "Yes. Mention your location in the form and we can arrange an in-person meeting in Vapi GIDC, Daman, Silvassa, or Valsad.",
  },
  {
    question: "Do I need a technical brief before contacting you?",
    answer:
      "Not at all. Just tell us what your business sells and what you want your website to do—we'll help structure the pages and scope.",
  },
];

export default function ContactPage() {
  const cleanPhone = BUSINESS_INFO.phone.replace(/\D/g, "");
  const whatsappHref = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent("Hi Craftly Studio, I'd like a free website audit.")}`
    : null;

  return (
    <>
      <JsonLd data={contactPageSchema()} />
      <JsonLd data={faqSchema(CONTACT_FAQS)} />

      {/* Compact Centred Hero */}
      <section className="pt-24 pb-12 md:pt-28 md:pb-14 bg-bg-inverse text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />
          <div className="absolute -bottom-24 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
          <div className="flex justify-center">
            <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} variant="light" />
          </div>
          <div className="max-w-3xl mx-auto mt-2">
            <h1 className="font-display text-4xl md:text-6xl font-extrabold mb-5 text-balance leading-tight">
              Let&apos;s talk about your{" "}
              <span className="text-accent whitespace-nowrap">website</span>.
            </h1>
            <p className="text-base md:text-xl text-stone-300 leading-relaxed mb-7 max-w-2xl mx-auto">
              Tell us what your business sells and what you want to improve. We&apos;ll review your site and send clear next steps within 48 hours.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs md:text-sm text-stone-400 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Free 48-hour audit
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Fixed quote before starting
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Zero obligation
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-14 md:py-20 bg-bg-primary">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left column: Win-Feel Next Steps & Direct Contact */}
            <div className="lg:col-span-5 space-y-6">
              {/* What happens next */}
              <div className="rounded-3xl border border-outline bg-[#fffdf9] p-6 md:p-7 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
                <p className="text-xs font-bold uppercase tracking-widest text-accent-strong mb-4">
                  What Happens Next
                </p>
                <ol className="space-y-4">
                  {NEXT_STEPS.map((item) => (
                    <li key={item.step} className="flex items-start gap-3.5">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-accent-soft text-accent-strong text-xs font-bold shrink-0 mt-0.5">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-on-surface">
                          {item.title}
                        </p>
                        <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Direct contact details */}
              <div className="rounded-3xl border border-outline bg-[#fffdf9] p-6 md:p-7 shadow-[0_4px_20px_rgba(28,25,23,0.03)] space-y-5">
                <p className="text-xs font-bold uppercase tracking-widest text-accent-strong">
                  Direct Ways to Reach Us
                </p>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-accent-soft flex items-center justify-center text-accent-strong shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-on-surface-variant">
                      Email Us
                    </p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-on-surface font-semibold hover:text-accent-strong transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                {BUSINESS_INFO.phone ? (
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-accent-soft flex items-center justify-center text-accent-strong shrink-0">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-on-surface-variant">
                        Call or WhatsApp
                      </p>
                      <a
                        href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, "")}`}
                        className="text-on-surface font-semibold hover:text-accent-strong transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                      >
                        {BUSINESS_INFO.phone}
                      </a>
                    </div>
                  </div>
                ) : null}

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-accent-soft flex items-center justify-center text-accent-strong shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-on-surface-variant">
                      Meet In Person
                    </p>
                    <p className="text-on-surface font-semibold text-sm">
                      Vapi, Gujarat, India (Mon&ndash;Sat, 9 AM &ndash; 6 PM)
                    </p>
                  </div>
                </div>

                {whatsappHref && (
                  <Link
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-surface hover:bg-accent-soft text-on-surface hover:text-accent-strong border border-outline hover:border-accent/30 px-5 py-3 rounded-full font-bold text-sm transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    WhatsApp for Free Audit
                  </Link>
                )}
              </div>

              {/* Privacy note */}
              <p className="text-xs text-on-surface-variant flex items-center gap-1.5 px-1">
                <Lock className="w-3.5 h-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
                Your details stay private and are never shared with third parties.
              </p>
            </div>

            {/* Right column: Form card */}
            <div className="lg:col-span-7 bg-[#fffdf9] border border-outline rounded-3xl shadow-[0_14px_40px_rgba(28,25,23,0.06)] overflow-hidden">
              <div className="bg-surface border-b border-outline px-6 md:px-8 py-5 md:py-6">
                <h2 className="font-display text-xl md:text-2xl font-bold text-on-surface">
                  Get your free website audit
                </h2>
                <p className="text-on-surface-variant text-sm mt-1">
                  Takes under 2 minutes &mdash; clear scope and next steps within 48 hours.
                </p>
              </div>
              <div className="px-6 md:px-8 py-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        title="Before You Reach Out"
        subtitle="Quick answers on our free website audit, response times, and in-person meetings."
        faqs={CONTACT_FAQS}
      />
    </>
  );
}
