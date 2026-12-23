"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Quote, Sparkles } from "lucide-react";

interface TestimonialItem {
  id?: string;
  quote: string;
  author: string;
  role: string;
  company?: string;
  avatar?: string;
  websiteUrl?: string;
  resultMetric?: string;
}

export default function TestimonialSection() {
  const [featured, setFeatured] = useState<TestimonialItem | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadTestimonials() {
      try {
        const res = await fetch("/api/testimonials?featured=true");
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && Array.isArray(data.testimonials) && data.testimonials.length > 0) {
          setFeatured(data.testimonials[0]);
        }
      } catch {
        // Stay on Founding-Client Offer when no live testimonials exist
      }
    }
    loadTestimonials();
    return () => {
      cancelled = true;
    };
  }, []);

  if (featured) {
    const roleDisplay = featured.company
      ? `${featured.role}, ${featured.company}`
      : featured.role;

    return (
      <section className="pt-16 pb-8 md:pt-20 md:pb-10 bg-surface relative overflow-hidden">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="max-w-2xl mx-auto bg-[#fffdf9] border border-outline rounded-3xl p-8 md:p-12 text-center shadow-[0_8px_30px_rgba(28,25,23,0.04)]">
            <div className="w-12 h-12 rounded-2xl bg-accent-soft flex items-center justify-center text-accent mx-auto mb-6 border border-accent/20">
              <Quote className="w-5 h-5" />
            </div>

            {featured.resultMetric && (
              <p className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-soft text-accent text-xs font-bold uppercase tracking-wider mb-5">
                {featured.resultMetric}
              </p>
            )}

            <blockquote className="font-display text-xl md:text-2xl font-semibold text-on-surface leading-relaxed mb-8">
              &ldquo;{featured.quote}&rdquo;
            </blockquote>

            <div className="flex flex-col items-center gap-3">
              {featured.avatar && (
                <Image
                  src={featured.avatar}
                  alt={featured.author}
                  width={52}
                  height={52}
                  className="w-13 h-13 rounded-full object-cover border border-outline"
                />
              )}
              <div>
                <p className="text-base font-bold text-on-surface">{featured.author}</p>
                <p className="text-sm text-on-surface-variant">{roleDisplay}</p>
                {featured.websiteUrl && (
                  <a
                    href={featured.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1 text-sm font-medium text-accent hover:underline"
                  >
                    Visit business &rarr;
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-16 pb-8 md:pt-20 md:pb-10 bg-surface relative overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="max-w-2xl mx-auto bg-[#fffdf9] border border-outline rounded-3xl p-8 md:p-12 text-center shadow-[0_8px_30px_rgba(28,25,23,0.04)]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-soft text-accent border border-accent/20 text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Founding-Client Offer
          </div>

          <h2 className="font-display text-2xl md:text-3xl font-extrabold text-on-surface leading-snug mb-4">
            We&apos;re onboarding 3 founding businesses in Vapi this quarter.
          </h2>

          <p className="text-sm md:text-base text-on-surface-variant leading-relaxed mb-8">
            No fabricated quotes or stock logos here. Partner with us as a founding client and get priority engineering, a custom Next.js build, and local SEO setup at a reduced launch rate in exchange for an honest case study once your site is live.
          </p>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-on-surface font-medium mb-8">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-accent" />
              Direct founder communication
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-accent" />
              Fixed milestone pricing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-accent" />
              100% code &amp; domain ownership
            </span>
          </div>

          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white px-7 py-3.5 rounded-full font-semibold text-sm md:text-base transition-all duration-200 shadow-md shadow-accent/20 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            Claim a Founding-Client Spot
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
