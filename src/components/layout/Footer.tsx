import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { BUSINESS_INFO, SERVICES, INDUSTRIES } from "@/lib/seo/constants";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

export default function Footer() {
  const cleanPhone = BUSINESS_INFO.phone.replace(/\D/g, "");
  const whatsappHref = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent("Hi Craftly Studio, I'd like a free website audit.")}`
    : "/contact";

  return (
    <footer className="relative overflow-hidden bg-bg-inverse text-white pt-11 pb-8 md:pt-12 md:pb-10 border-t border-white/10">
      <div className="absolute -top-24 right-0 w-80 h-80 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        
        {/* Top Conversion CTA Band */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-7 mb-7 md:pb-8 md:mb-8 border-b border-white/10">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">
              Want more enquiries from your website?
            </h2>
            <p className="text-sm md:text-base text-stone-300">
              We&apos;ll review your website and send next steps within 48 hours.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full md:w-auto shrink-0">
            <Link
              href={whatsappHref}
              target={cleanPhone ? "_blank" : undefined}
              rel={cleanPhone ? "noopener noreferrer" : undefined}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent-strong hover:bg-[#bf3d14] text-white px-6 py-3.5 rounded-full font-bold text-sm md:text-base transition-all duration-200 shadow-lg shadow-accent/20 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse min-h-[44px]"
            >
              {cleanPhone && <MessageCircle className="w-4 h-4" />}
              {cleanPhone ? "WhatsApp for Free Audit" : "Get Free Audit"}
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/[0.06] hover:bg-white/[0.12] text-stone-100 border border-white/15 hover:border-white/25 px-5 py-3.5 rounded-full font-semibold text-sm md:text-base transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-inverse min-h-[44px]"
            >
              <Mail className="w-4 h-4" />
              Email us
            </a>
          </div>
        </div>

        {/* Main 12-Column Grid (4 / 3 / 3 / 2 on desktop, 32px gap) */}
        <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-12 gap-8 mb-7 md:mb-8">
          
          {/* Brand Column (4 cols on lg, full width on md & mobile) */}
          <div className="col-span-2 md:col-span-6 lg:col-span-4 flex flex-col items-start">
            <div className="flex items-center gap-2.5 h-8 mb-5">
              <span className="w-8 h-8 bg-accent-strong rounded-lg flex items-center justify-center text-white font-display font-extrabold">C</span>
              <span className="font-display font-extrabold text-xl tracking-tight text-white">Craftly Studio</span>
            </div>
            <p className="text-stone-300 text-sm md:text-base leading-relaxed mb-5 max-w-sm">
              Websites, SEO and AI automation for manufacturers, clinics and local businesses in Vapi.
            </p>
            {/* NAP - Address, Phone & Email (name omitted here to avoid repetition) */}
            <address className="not-italic text-stone-300 text-sm mb-5 space-y-1.5">
              <p>
                {BUSINESS_INFO.address.addressLocality}, {BUSINESS_INFO.address.addressRegion}, India &ndash; {BUSINESS_INFO.address.postalCode}
              </p>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                {BUSINESS_INFO.phone && (
                  <>
                    <a
                      href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, "")}`}
                      className="hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                    <span aria-hidden="true" className="text-stone-500">&middot;</span>
                  </>
                )}
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
            </address>
            <Link
              href={BUSINESS_INFO.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-white text-stone-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label="Craftly Studio on LinkedIn"
            >
              <LinkedInIcon className="w-4 h-4" />
            </Link>
          </div>

          {/* Services Column (3 cols on lg) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3">
            <h5 className="h-8 flex items-center font-bold mb-5 uppercase text-xs tracking-widest text-accent">
              Services
            </h5>
            <ul className="space-y-1 md:space-y-3 text-stone-300 text-sm">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors font-semibold text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                >
                  View all &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries Column (3 cols on lg) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3">
            <h5 className="h-8 flex items-center font-bold mb-5 uppercase text-xs tracking-widest text-accent">
              Industries
            </h5>
            <ul className="space-y-1 md:space-y-3 text-stone-300 text-sm">
              {INDUSTRIES.slice(0, 5).map((industry) => (
                <li key={industry.id}>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                  >
                    {industry.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/industries"
                  className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors font-semibold text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                >
                  View all &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column (2 cols on lg) */}
          <div className="col-span-2 md:col-span-2 lg:col-span-2">
            <h5 className="h-8 flex items-center font-bold mb-5 uppercase text-xs tracking-widest text-accent">
              Company
            </h5>
            <ul className="grid grid-cols-2 sm:flex sm:flex-col gap-x-4 space-y-1 md:space-y-3 text-stone-300 text-sm">
              <li>
                <Link href="/portfolio" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded">
                  About
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/blog" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-5 md:pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-stone-300">
          <p>&copy; {new Date().getFullYear()} Craftly Studio. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded">
              Privacy
            </Link>
            <Link href="/terms" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded">
              Terms
            </Link>
            <Link href="/refund-policy" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded">
              Refund Policy
            </Link>
            <Link href="/sitemap" className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
