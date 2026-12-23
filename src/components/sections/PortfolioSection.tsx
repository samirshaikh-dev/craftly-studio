"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";

const DEMO_BUILDS = [
  {
    id: "manufacturing-demo",
    title: "Industrial & B2B Catalog Concept",
    badge: "Concept Demo • Manufacturing",
    problem:
      "Many factory websites in Vapi hide product specs inside heavy PDFs and are hard to read on mobile.",
    approach:
      "A clean, searchable product catalog with fast mobile pages and a one-tap WhatsApp & RFQ enquiry flow.",
    highlights: [
      "Filterable product & grade catalog",
      "One-tap WhatsApp & RFQ enquiry",
    ],
    tags: ["B2B Catalog", "Mobile-First", "Local SEO"],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA-CcCP4pelmuDkUTfIB6iBv_QZ06SFdsvEvnBNz_YHP9v6Ritaoq733KYa0MbnPEbKl6_UPDrHhqAHG0i304xQJb1dJXPUjsIUWqmFAdhQH4ASBkHoPXSeZPhxCgL2M2F8RwF75wJNZ_xLhdeKTcUtX5dCX0TVchfCLNrkPQRQ2YuD3JZtvxYxQdp8sWh4Gigv9n3zoAej2Cwo-pmvqrURsHq1EBJMyG3nEUMjxLo9kkddjXjpw9Od",
    ctaHref: "/contact?service=website-development",
  },
  {
    id: "clinic-demo",
    title: "Clinic & Appointment Booking Concept",
    badge: "Concept Demo • Healthcare",
    problem:
      "Patients looking for a clinic on their phone often struggle to find timings, doctor details, or a booking button.",
    approach:
      "Clear doctor profiles, treatment pages, and an effortless appointment request flow connected directly to WhatsApp.",
    highlights: [
      "Clear OPD timings & doctor profiles",
      "Fast mobile appointment request",
    ],
    tags: ["Clinic UX", "WhatsApp Booking", "Google Maps SEO"],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCPhecCwmsxbNV5t8XbdjEtkqtI2nMb_CFO5XTNEQt0soXWKJH3zxNx68FwiGEEEfB1Lmmh-mfRMeJSjuD5rq147vx2gmLw-PeGVCBfAFAQZDcccYGqO_YlXmlbLv6jDXTDcVH4vNQBTg9yI_eK7LS9P40BPTjOA-jUMyXttvAZ2TaI9b2BorYubLAeKSJ3yRsoyZNi02EEzimgZ3tGpexieafAghws8_-bkCQfzKt6rfqd5eIdm6Xf",
    ctaHref: "/contact?service=website-development",
  },
];

export default function PortfolioSection() {
  return (
    <section className="py-14 md:py-20 bg-bg-primary relative overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-accent-strong uppercase tracking-widest block mb-3">
              Concept Demos
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface">
              How Your Website Can Work
            </h2>
            <p className="mt-2 text-sm md:text-base text-on-surface-variant">
              Sample layouts showing how we structure speed, mobile usability, and enquiry capture for local businesses.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="group/all inline-flex items-center gap-1.5 text-accent-strong font-bold transition-colors hover:text-[#bf3d14] text-base shrink-0"
          >
            View All Demos
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5" />
          </Link>
        </div>

        {/* Demos Stack */}
        <div className="space-y-16 md:space-y-20">
          {DEMO_BUILDS.map((demo, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={demo.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Image Container */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-6 relative ${isEven ? "lg:order-1" : "lg:order-2"}`}
                >
                  <div className="bg-[#fffdf9] rounded-3xl p-3.5 border border-outline shadow-[0_12px_36px_rgba(28,25,23,0.05)] overflow-hidden relative group">
                    <div className="aspect-[4/3] bg-surface rounded-2xl overflow-hidden relative">
                      <Image
                        src={demo.image}
                        alt={demo.title}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Content Container */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
                  className={`lg:col-span-6 flex flex-col items-start ${isEven ? "lg:order-2" : "lg:order-1"}`}
                >
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent-soft text-accent-strong border border-accent/20 text-xs font-bold uppercase tracking-wider mb-4">
                    {demo.badge}
                  </span>

                  <h3 className="font-display text-2xl md:text-4xl font-extrabold text-on-surface mb-5 tracking-tight">
                    {demo.title}
                  </h3>

                  {/* Problem & Approach */}
                  <div className="space-y-3 mb-6 w-full">
                    <div className="bg-surface p-4 rounded-2xl border border-outline">
                      <p className="text-[11px] font-bold uppercase text-on-surface-variant tracking-wider mb-1">
                        Common Problem
                      </p>
                      <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                        {demo.problem}
                      </p>
                    </div>
                    <div className="bg-accent-soft/60 p-4 rounded-2xl border border-accent/20">
                      <p className="text-[11px] font-bold uppercase text-accent-strong tracking-wider mb-1">
                        How We Solve It
                      </p>
                      <p className="text-on-surface text-sm md:text-base leading-relaxed">
                        {demo.approach}
                      </p>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-6">
                    {demo.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm md:text-base font-medium text-on-surface"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent-strong shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags & CTA */}
                  <div className="flex flex-wrap items-center justify-between gap-4 w-full pt-5 border-t border-outline">
                    <div className="flex flex-wrap gap-2">
                      {demo.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-semibold px-3 py-1 rounded-full bg-surface text-on-surface-variant border border-outline"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={demo.ctaHref}
                      className="group inline-flex items-center gap-1.5 text-sm font-bold text-accent-strong hover:text-[#bf3d14] transition-colors"
                    >
                      Request a similar build
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
