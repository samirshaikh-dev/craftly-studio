import Link from "next/link";
import { MessageCircle } from "lucide-react";
import NavLink from "./NavLink";
import { BUSINESS_INFO } from "@/lib/seo/constants";

export default function DesktopNav() {
  const cleanPhone = BUSINESS_INFO.phone.replace(/\D/g, "");
  const whatsappHref = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent("Hi Craftly Studio, I'd like a free website audit.")}`
    : "/contact";

  return (
    <>
      {/* Centered navigation links: Services · Industries · Work · Pricing · About */}
      <div className="hidden md:flex items-center gap-7 lg:gap-8">
        <NavLink href="/services">Services</NavLink>
        <NavLink href="/industries/manufacturing">Industries</NavLink>
        <NavLink href="/portfolio">Work</NavLink>
        <NavLink href="/pricing">Pricing</NavLink>
        <NavLink href="/about">About</NavLink>
      </div>

      {/* WhatsApp icon + Primary CTA button on the right */}
      <div className="hidden md:flex items-center gap-2.5">
        <Link
          href={whatsappHref}
          target={cleanPhone ? "_blank" : undefined}
          rel={cleanPhone ? "noopener noreferrer" : undefined}
          aria-label={cleanPhone ? "Chat on WhatsApp" : "Quick Contact"}
          title={cleanPhone ? "Chat on WhatsApp" : "Quick Contact"}
          className="w-10 h-10 rounded-full border border-outline bg-surface hover:bg-accent-soft hover:border-accent/35 text-on-surface hover:text-accent-strong flex items-center justify-center transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <MessageCircle className="w-4 h-4" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center bg-accent-strong hover:bg-[#bf3d14] text-white px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          Get Free Audit
        </Link>
      </div>
    </>
  );
}
