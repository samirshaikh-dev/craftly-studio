"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Factory, HeartPulse, Briefcase, ArrowRight } from "lucide-react";
import Link from "next/link";

const INDUSTRIES = [
  {
    id: "manufacturing",
    title: "Manufacturing & GIDC",
    description:
      "Clean product catalogs, specification PDFs, and direct quote forms built for B2B buyers and industrial units.",
    icon: Factory,
    href: "/industries/manufacturing",
  },
  {
    id: "healthcare-clinics",
    title: "Clinics & Healthcare",
    description:
      "Trust-building doctor profiles, clear OPD timings, and one-tap WhatsApp appointment requests for patients.",
    icon: HeartPulse,
    href: "/industries/healthcare-clinics",
  },
  {
    id: "local-services",
    title: "Hospitality & Local Services",
    description:
      "Mobile-first websites for hotels, restaurants, CA firms, and real estate teams that turn local searches into calls.",
    icon: Briefcase,
    href: "/industries",
  },
];

export default function IndustriesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-14 md:py-20 bg-bg-inverse text-white relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-3">
            Tailored for Local Buyers
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold mb-5 leading-tight">
            Built for Vapi&apos;s Key Industries
          </h2>
          <p className="text-base md:text-lg text-stone-300 max-w-xl mx-auto leading-relaxed">
            Every business type has different customers. We shape your website around how your buyers actually enquire.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {INDUSTRIES.map((ind, index) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : index * 0.1 }}
                className="group relative"
              >
                <div className="h-full rounded-3xl border border-white/[0.08] bg-white/[0.03] p-7 md:p-8 flex flex-col justify-between transition-all duration-200 hover:bg-white/[0.05] hover:border-accent/35 hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-accent/15 text-accent flex items-center justify-center mb-6 border border-accent/20">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <h3 className="font-display text-2xl font-bold mb-3 tracking-tight text-white">
                      {ind.title}
                    </h3>

                    <p className="text-stone-300 text-sm md:text-base leading-relaxed mb-7">
                      {ind.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08]">
                    <Link
                      href={ind.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded group/btn"
                    >
                      See how we help
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-sm font-bold text-stone-200 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          >
            Explore all 8 industries we serve
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
