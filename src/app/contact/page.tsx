import type { Metadata } from "next";
import { Lock, Mail, MapPin, Phone } from "lucide-react";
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
    text: "We review your current website or goals",
  },
  {
    step: "02",
    text: "15-minute call or WhatsApp chat",
  },
  {
    step: "03",
    text: "Fixed scope & quote within 48 hours",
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
  return (
    <>
      <JsonLd data={contactPageSchema()} />
      <JsonLd data={faqSchema(CONTACT_FAQS)} />
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-bg-primary">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start mt-4">
            {/* Left column */}
            <div className="lg:col-span-5">
            

              <h1 className="font-display text-4xl md:text-5xl font-extrabold text-on-surface mb-5 leading-tight text-balance">
                Let&apos;s talk about your{" "}
                <span className="text-accent-strong">website</span>.
              </h1>
              <p className="text-base md:text-lg text-on-surface-variant mb-8 leading-relaxed">
                Tell us what your business sells and what you want to improve. We&apos;ll review your current site and send you a clear plan and fixed quote.
              </p>

              {/* What happens after you send */}
              <div className="rounded-2xl border border-outline bg-[#fffdf9] p-5 mb-8 shadow-[0_4px_16px_rgba(28,25,23,0.03)]">
                <p className="text-xs font-bold uppercase tracking-wider text-accent-strong mb-3">
                  What happens next
                </p>
                <ol className="space-y-2.5">
                  {NEXT_STEPS.map((item) => (
                    <li key={item.step} className="flex items-center gap-3 text-sm text-on-surface">
                      <span className="text-xs font-bold font-mono text-accent-strong shrink-0">
                        {item.step}
                      </span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Contact info */}
              <div className="space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-accent-soft flex items-center justify-center text-accent-strong shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-on-surface-variant">
                      Email Us
                    </p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-on-surface font-semibold hover:text-accent-strong transition-colors text-sm"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                {BUSINESS_INFO.phone ? (
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-accent-soft flex items-center justify-center text-accent-strong shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-on-surface-variant">
                        Call or WhatsApp
                      </p>
                      <a
                        href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, "")}`}
                        className="text-on-surface font-semibold hover:text-accent-strong transition-colors text-sm"
                      >
                        {BUSINESS_INFO.phone}
                      </a>
                    </div>
                  </div>
                ) : null}

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-accent-soft flex items-center justify-center text-accent-strong shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-on-surface-variant">
                      Based In
                    </p>
                    <p className="text-on-surface font-semibold text-sm">
                      Vapi, Gujarat, India (Mon&ndash;Sat, 9 AM &ndash; 6 PM)
                    </p>
                  </div>
                </div>
              </div>

              {/* Privacy note */}
              <p className="mt-7 text-xs text-on-surface-variant flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 shrink-0" />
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
                  Takes under 2 minutes &mdash; zero obligation.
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
