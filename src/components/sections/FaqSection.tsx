"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/seo/constants";
import type { FaqItem } from "@/lib/seo/schemas";

interface FaqSectionProps {
  title?: string;
  subtitle?: string;
  faqs: FaqItem[];
}

interface FaqItemRowProps {
  faq: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}

function FaqItemRow({ faq, isOpen, onToggle }: FaqItemRowProps) {
  return (
    <div className="border border-outline rounded-2xl overflow-hidden bg-[#fffdf9] transition-all duration-300 hover:border-accent/35 shadow-[0_2px_10px_rgba(28,25,23,0.03)]">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-6 p-6 cursor-pointer text-left font-bold text-base md:text-lg text-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset rounded-2xl"
      >
        <span className="leading-snug">{faq.question}</span>
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
            isOpen
              ? "bg-accent-soft text-accent rotate-180"
              : "bg-surface text-on-surface-variant"
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <div className="px-6 pb-6 text-on-surface-variant text-sm md:text-base leading-relaxed border-t border-outline/60 pt-4">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqSection({
  title = "Frequently Asked Questions",
  subtitle,
  faqs,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const cleanPhone = BUSINESS_INFO.phone.replace(/\D/g, "");
  const whatsappHref = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent("Hi Craftly Studio, I have a question about a website project.")}`
    : "/contact";

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="pt-8 pb-16 md:pt-10 md:pb-20 bg-bg-primary border-t border-outline/60">
      <div className="max-w-container-max mx-auto grid gap-10 px-margin-mobile md:px-margin-desktop lg:grid-cols-12 items-start">
        {/* Left Column: Heading, Intro & Direct Question Link */}
        <div className="lg:col-span-4 text-left">
          <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-3">
            FAQ
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-on-surface mb-4 leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm md:text-base text-on-surface-variant leading-relaxed mb-6">
              {subtitle}
            </p>
          )}
          <div className="pt-2">
            <p className="text-sm font-semibold text-on-surface mb-2">
              Still have questions?
            </p>
            <Link
              href={whatsappHref}
              target={cleanPhone ? "_blank" : undefined}
              rel={cleanPhone ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 text-sm md:text-base font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            >
              <MessageCircle className="w-4 h-4" />
              {cleanPhone ? "Message us on WhatsApp" : "Ask us directly"} &rarr;
            </Link>
          </div>
        </div>

        {/* Right Column: Full-Width Accordion Stack */}
        <div className="space-y-3 lg:col-span-8">
          {faqs.map((faq, index) => (
            <FaqItemRow
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
