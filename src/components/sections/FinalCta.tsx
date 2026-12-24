"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export interface FinalCtaStep {
  step: string;
  label: string;
}

export interface FinalCtaProps {
  badge?: string;
  headline?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  steps?: FinalCtaStep[];
  trustItems?: string[];
}

const DEFAULT_STEPS: FinalCtaStep[] = [
  { step: "01", label: "Tell us your goal in 1 minute" },
  { step: "02", label: "15-min call or WhatsApp chat" },
  { step: "03", label: "Fixed scope & quote in 48h" },
];

const DEFAULT_TRUST_ITEMS = [
  "Free Website Review",
  "15-Min Call or WhatsApp",
  "No Obligation",
];

export default function FinalCta({
  badge = "Free Website Review",
  headline = "Want a website that brings more enquiries?",
  description = "Tell us about your business and what you sell. We'll review your current site and send you a clear plan and fixed quote.",
  ctaLabel = "Book Free Audit",
  ctaHref = "/contact",
  secondaryLabel,
  secondaryHref,
  steps = DEFAULT_STEPS,
  trustItems = DEFAULT_TRUST_ITEMS,
}: FinalCtaProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-14 md:py-20 bg-bg-primary relative overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Main CTA Panel */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#14110f] rounded-[40px] p-8 md:p-16 text-center relative overflow-hidden border border-white/[0.08] shadow-[0_24px_60px_rgba(20,17,15,0.35)]"
        >
          {/* Deep glowing background meshes */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <div className="absolute inset-0">
              <Image
                src="/craftly-studio-digital-agency-vapi-gujarat.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-[#14110f]/75" />
            </div>
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/20 rounded-full blur-[100px]" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px]" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            {/* Tag/Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] backdrop-blur-md text-accent text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              {badge}
            </div>

            {/* Headline */}
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white mb-5 leading-tight tracking-tight text-balance">
              {headline}
            </h2>

            {/* Description */}
            <p className="text-base md:text-lg text-stone-300 mb-9 leading-relaxed max-w-xl text-balance">
              {description}
            </p>

            {/* Clear 3-Step "What Happens Next" */}
            {steps.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl mb-10">
                {steps.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-center gap-3 rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 text-left"
                  >
                    <span className="text-xs font-bold text-accent font-mono shrink-0">
                      {item.step}
                    </span>
                    <span className="text-xs md:text-sm font-medium text-stone-200">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href={ctaHref}
                className="group inline-flex items-center gap-2.5 bg-accent-strong hover:bg-[#bf3d14] text-white px-9 py-4.5 rounded-full font-bold text-base md:text-lg transition-all duration-200 shadow-lg shadow-accent/20 hover:shadow-accent/40 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#14110f] cursor-pointer"
              >
                {ctaLabel}
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
              {secondaryLabel && secondaryHref && (
                <Link
                  href={secondaryHref}
                  className="inline-flex items-center justify-center bg-white/[0.06] hover:bg-white/[0.12] text-stone-100 border border-white/15 hover:border-white/25 px-8 py-4.5 rounded-full font-bold text-base md:text-lg transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#14110f]"
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>

            {/* Trust Badges / Microcopy */}
            {trustItems.length > 0 && (
              <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 mt-9 text-xs font-semibold text-stone-400 tracking-wide uppercase">
                {trustItems.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-6">
                    {idx > 0 && (
                      <span className="hidden sm:inline text-white/10" aria-hidden="true">
                        &bull;
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {item}
                    </span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
