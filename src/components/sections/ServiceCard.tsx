"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Laptop, Bot, Search, Palette, ShieldCheck } from "lucide-react";
import { ServiceItem } from "@/types/service";

const iconMap = {
  laptop: Laptop,
  bot: Bot,
  search: Search,
  palette: Palette,
  shield: ShieldCheck,
};

interface ServiceCardProps {
  service: ServiceItem;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const { title, description, isFeatured, href } = service;
  const Icon = iconMap[service.icon as keyof typeof iconMap] || Laptop;
  const prefersReducedMotion = useReducedMotion();

  return (
    <Link
      href={href}
      className={`${service.gridClass} group block h-full rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary active:scale-[0.99] transition-transform duration-150`}
    >
      <motion.div
        whileHover={
          prefersReducedMotion
            ? undefined
            : {
                y: -6,
              }
        }
        transition={{
          duration: 0.25,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`h-full relative overflow-hidden rounded-[24px] border border-outline bg-[#fffdf9] p-8 md:p-10 shadow-[0_4px_20px_rgba(28,25,23,0.03)] transition-colors duration-300 group-hover:border-accent/35 group-hover:bg-[#fffaf4] group-hover:shadow-[0_18px_36px_rgba(255,106,61,0.08)] flex flex-col justify-between ${
          isFeatured ? "min-h-[400px] lg:min-h-[440px]" : "min-h-[350px]"
        }`}
      >
        {/* Subtle decorative gradient background for featured cards */}
        {isFeatured && (
          <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.04] via-transparent to-amber-500/[0.02] pointer-events-none" />
        )}

        {/* Top & Middle Content Container */}
        <div>
          <div className="flex items-start justify-between gap-4 mb-8">
            {/* Icon Container with Hover Glow */}
            <div className="relative inline-block">
              {/* Soft orange glow behind icon on hover */}
              <div className="absolute inset-0 bg-accent/25 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out" />
              
              {/* Actual Icon Box (56px for standard, 64px for featured) */}
              <div className={`relative flex items-center justify-center bg-accent-soft text-accent rounded-2xl transition-all duration-300 ${
                isFeatured ? "w-16 h-16" : "w-14 h-14"
              }`}>
                <Icon className={isFeatured ? "w-8 h-8" : "w-6 h-6"} />
              </div>
            </div>

            {isFeatured && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-accent-soft text-accent border border-accent/20">
                Most Popular
              </span>
            )}
          </div>

          {/* Service Title */}
          <h3 className={`font-display font-bold text-on-surface mb-4 transition-colors ${
            isFeatured ? "text-3xl md:text-4xl" : "text-2xl"
          }`}>
            {title}
          </h3>
          
          {/* Service Description */}
          <p className={`text-on-surface-variant leading-relaxed transition-colors group-hover:text-on-surface/90 ${
            isFeatured ? "text-lg max-w-xl" : "text-base"
          }`}>
            {description}
          </p>
        </div>

        {/* Bottom Content (Divider and CTA) */}
        <div className="mt-8">
          {/* Thin Divider that expands left to right on hover */}
          <div className="relative w-full h-[1px] bg-outline mb-6 overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-full bg-accent origin-left transition-transform duration-300 ease-out scale-x-0 group-hover:scale-x-100" />
          </div>

          {/* Learn More CTA */}
          <span className="inline-flex items-center gap-2 text-accent font-semibold transition-colors">
            Explore Scope
            <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
          </span>
        </div>
      </motion.div>
    </Link>
  );
}
