"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export default function ServicesHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative pt-24 pb-12 md:pt-28 md:pb-14 bg-bg-inverse text-white overflow-hidden">
      {/* Warm Ambient Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-24 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />
        <div className="absolute -bottom-24 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
        <div className="flex justify-center">
          <Breadcrumbs items={[{ label: "Services", href: "/services" }]} variant="light" />
        </div>

        <div className="max-w-3xl mx-auto mt-2">
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl md:text-6xl font-extrabold tracking-tight mb-5 leading-tight text-balance"
          >
            Websites &amp; Systems That Bring{" "}
            <span className="text-accent whitespace-nowrap">Real Enquiries</span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-base md:text-xl text-stone-300 max-w-2xl mx-auto mb-7 leading-relaxed"
          >
            Custom websites, local Google visibility, and simple automation built for businesses in Vapi and South Gujarat.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4"
          >
            <Link
              href="/contact"
              className="group w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-accent-strong hover:bg-[#bf3d14] text-white px-8 py-4 rounded-full font-bold text-base md:text-lg transition-all duration-200 shadow-lg shadow-accent/20 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse"
            >
              Get Free Audit
              <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/pricing"
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center bg-white/[0.06] hover:bg-white/[0.12] text-stone-100 border border-white/15 hover:border-white/25 px-8 py-4 rounded-full font-bold text-base md:text-lg transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse"
            >
              View Pricing
            </Link>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.24 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs md:text-sm text-stone-400 font-medium"
          >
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
