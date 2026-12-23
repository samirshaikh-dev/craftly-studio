"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, CheckCircle2, ShieldCheck } from "lucide-react";

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  delivery: string;
  features: string[];
  popular: boolean;
  cta: string;
}

interface PricingCardsProps {
  plans: PricingPlan[];
}

export default function PricingCards({ plans }: PricingCardsProps) {
  const [selectedId, setSelectedId] = useState<string>(
    plans.find((p) => p.popular)?.id ?? plans[0]?.id ?? ""
  );
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-14 md:py-20 bg-surface border-b border-outline/60">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan) => {
            const isSelected = selectedId === plan.id;

            return (
              <motion.div
                key={plan.id}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedId(plan.id)}
                className={`relative flex flex-col justify-between p-7 md:p-9 rounded-3xl border transition-all duration-200 cursor-pointer ${
                  plan.popular ? "order-first lg:order-none" : ""
                } ${
                  plan.popular
                    ? "bg-[#fffdf9] border-accent/50 shadow-[0_18px_40px_rgba(217,72,26,0.10)] ring-2 ring-accent/15"
                    : isSelected
                      ? "bg-[#fffdf9] border-accent/40 shadow-[0_10px_28px_rgba(28,25,23,0.06)]"
                      : "bg-[#fffdf9] border-outline hover:border-accent/30 shadow-[0_4px_20px_rgba(28,25,23,0.03)]"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 py-1 px-4 rounded-full bg-accent-strong text-white font-bold text-xs tracking-wider uppercase shadow-sm whitespace-nowrap">
                    Most Popular
                  </span>
                )}

                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h2 className="font-display text-2xl font-bold text-on-surface">
                      {plan.name}
                    </h2>
                    {isSelected && (
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-accent-soft text-accent-strong text-xs font-bold shrink-0"
                        aria-live="polite"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Selected
                      </span>
                    )}
                  </div>

                  <p className="text-sm md:text-base text-on-surface-variant mb-6 leading-relaxed">
                    {plan.description}
                  </p>

                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="font-display text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-sm text-on-surface-variant font-medium">
                      / {plan.period}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-strong bg-accent-soft border border-accent/15 px-3 py-1 rounded-full mb-6">
                    Typical delivery: {plan.delivery}
                  </div>

                  <ul className="space-y-3 mb-8 border-t border-outline/70 pt-6">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm md:text-base text-on-surface"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent-strong shrink-0 mt-1" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?plan=${encodeURIComponent(plan.id)}`}
                  onClick={(e) => e.stopPropagation()}
                  className={`group w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full font-bold text-sm md:text-base transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                    plan.popular
                      ? "bg-accent-strong hover:bg-[#bf3d14] text-white shadow-md shadow-accent/20"
                      : "bg-surface hover:bg-accent-soft text-on-surface hover:text-accent-strong border border-outline hover:border-accent/30"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Always-Included Guarantee Strip */}
        <div className="mt-10 rounded-2xl border border-outline bg-[#fffdf9] p-5 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent-soft text-accent-strong flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-bold text-sm md:text-base text-on-surface">
                Included with every plan
              </p>
              <p className="text-xs md:text-sm text-on-surface-variant">
                40 / 40 / 20 milestone payments &middot; 100% domain &amp; code ownership &middot; No hidden fees
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="text-sm font-bold text-accent-strong hover:underline shrink-0"
          >
            Not sure which fits? Get a free audit &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
