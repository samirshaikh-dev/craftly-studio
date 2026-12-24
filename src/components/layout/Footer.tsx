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

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

function RedditIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M14.238 15.348c.085.084.085.221 0 .306-.465.462-1.194.687-2.238.687-1.044 0-1.773-.225-2.238-.687a.216.216 0 0 1 0-.306c.085-.084.222-.084.307 0 .379.378 1.008.562 1.931.562.924 0 1.552-.184 1.931-.562a.217.217 0 0 1 .307 0zm-3.797-2.346c0-.597-.484-1.081-1.081-1.081-.597 0-1.081.484-1.081 1.081 0 .597.484 1.081 1.081 1.081.597 0 1.081-.484 1.081-1.081zm4.199-1.081c-.597 0-1.081.484-1.081 1.081 0 .597.484 1.081 1.081 1.081.597 0 1.081-.484 1.081-1.081 0-.597-.484-1.081-1.081-1.081zM24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0s12 5.373 12 12zm-4.236-.534c0-.99-.802-1.793-1.793-1.793-.482 0-.919.191-1.242.5-1.227-.883-2.924-1.454-4.803-1.519l.82-3.854 2.671.567a1.268 1.268 0 0 0 1.258 1.118c.7 0 1.268-.568 1.268-1.268s-.568-1.268-1.268-1.268c-.501 0-.933.29-1.139.711l-2.987-.635a.352.352 0 0 0-.417.27l-.913 4.294c-1.915.052-3.643.627-4.892 1.524a1.787 1.787 0 0 0-1.248-.506c-.99 0-1.793.803-1.793 1.793 0 .729.435 1.356 1.06 1.637a3.27 3.27 0 0 0-.046.53c0 2.759 3.214 4.996 7.179 4.996 3.965 0 7.179-2.237 7.179-4.996 0-.184-.015-.364-.042-.542a1.794 1.794 0 0 0 1.033-1.625z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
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
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={BUSINESS_INFO.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-accent-strong hover:border-accent-strong hover:text-white text-stone-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Craftly Studio on LinkedIn"
              >
                <LinkedInIcon className="w-4 h-4" />
              </Link>
              <Link
                href={BUSINESS_INFO.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-accent-strong hover:border-accent-strong hover:text-white text-stone-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Craftly Studio on Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </Link>
              <Link
                href={BUSINESS_INFO.socialLinks.reddit}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-accent-strong hover:border-accent-strong hover:text-white text-stone-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Craftly Studio on Reddit"
              >
                <RedditIcon className="w-4 h-4" />
              </Link>
              <Link
                href={BUSINESS_INFO.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-accent-strong hover:border-accent-strong hover:text-white text-stone-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Craftly Studio on YouTube"
              >
                <YouTubeIcon className="w-4 h-4" />
              </Link>
              <Link
                href={BUSINESS_INFO.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-accent-strong hover:border-accent-strong hover:text-white text-stone-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label="Craftly Studio on Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </Link>
            </div>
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
