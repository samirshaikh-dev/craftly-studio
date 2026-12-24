import ServiceCard from "./ServiceCard";
import { ServiceItem } from "@/types/service";

const services: ServiceItem[] = [
  {
    id: "web-dev",
    title: "Website Development",
    description: "Custom business websites built to load fast on phones and turn visitors into calls and WhatsApp enquiries.",
    icon: "laptop",
    isFeatured: true,
    gridClass: "col-span-6 md:col-span-3 lg:col-span-3",
    href: "/services#web-dev",
  },
  {
    id: "ai-auto",
    title: "AI Automation",
    description: "Smart WhatsApp and website chat replies that answer common questions and capture leads 24/7.",
    icon: "bot",
    isFeatured: true,
    gridClass: "col-span-6 md:col-span-3 lg:col-span-3",
    href: "/services#ai-auto",
  },
  {
    id: "local-seo",
    title: "Local SEO",
    description: "Show up on Google and Maps when local customers in Vapi, Daman, and Valsad search for your services.",
    icon: "search",
    isFeatured: false,
    gridClass: "col-span-6 md:col-span-3 lg:col-span-2",
    href: "/services#local-seo",
  },
  {
    id: "web-redesign",
    title: "Website Redesign",
    description: "Turn an outdated, slow website into a clean, trustworthy site that works smoothly on every phone.",
    icon: "palette",
    isFeatured: false,
    gridClass: "col-span-6 md:col-span-3 lg:col-span-2",
    href: "/services#web-redesign",
  },
  {
    id: "sys-maintenance",
    title: "Website Maintenance",
    description: "Regular backups, security checks, and quick text or photo updates so you stay worry-free after launch.",
    icon: "shield",
    isFeatured: false,
    gridClass: "col-span-6 md:col-span-6 lg:col-span-2",
    href: "/services#sys-maintenance",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-14 md:py-20 bg-bg-primary">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="max-w-3xl mb-10 md:mb-12">
          <span className="text-xs font-bold text-accent-strong uppercase tracking-widest block mb-3">
            What We Build
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-on-surface mb-4">
            Solutions Built for Enquiries
          </h2>
          <p className="text-base md:text-lg text-on-surface-variant">
            Clear scope, honest pricing, and websites built around what helps your business grow.
          </p>
        </div>
        <div className="grid grid-cols-6 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
