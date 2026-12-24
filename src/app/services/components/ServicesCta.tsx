"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const NEXT_STEPS = [
  { step: "01", label: "Share your goal in 60s" },
  { step: "02", label: "15-min live site audit" },
  { step: "03", label: "Fixed-scope plan in 48h" },
];

export default function ServicesCta() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-14 md:py-20 bg-bg-primary">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="bg-bg-inverse rounded-[40px] p-8 md:p-16 text-center relative overflow-hidden border border-white/[0.08] shadow-2xl">
          {/* Subtle Background Gradients */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute -top-12 -right-12 w-[350px] h-[350px] bg-accent rounded-full blur-[100px]" />
            <div className="absolute -bottom-12 -left-12 w-[350px] h-[350px] bg-amber-500 rounded-full blur-[100px]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem]" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-display text-3xl md:text-5xl font-bold text-white mb-5 tracking-tight"
            >
              Ready to Build Something Great?
            </motion.h2>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-base md:text-lg text-stone-300 mb-8 leading-relaxed"
            >
              Let&apos;s discuss your business goals and create a solution that helps you grow.
            </motion.p>

            {/* Clear 3-Step "What Happens Next" */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl mx-auto mb-9">
              {NEXT_STEPS.map((item) => (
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

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/contact"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-accent-strong hover:bg-[#bf3d14] text-white px-9 py-4 rounded-full font-bold text-base md:text-lg transition-all duration-200 shadow-lg shadow-accent/20 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse group"
              >
                Get Free Audit
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/pricing"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-white/[0.06] hover:bg-white/[0.12] text-stone-100 border border-white/15 hover:border-white/25 px-9 py-4 rounded-full font-bold text-base md:text-lg transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse"
              >
                View Pricing
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
