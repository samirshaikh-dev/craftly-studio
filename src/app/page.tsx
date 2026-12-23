import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import TrustIndicators from "@/components/sections/TrustIndicators";
import ProblemStatement from "@/components/sections/ProblemStatement";
import ServicesSection from "@/components/sections/ServicesSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import TestimonialSection from "@/components/sections/TestimonialSection";
import FinalCta from "@/components/sections/FinalCta";
import FaqSection from "@/components/sections/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema, type FaqItem } from "@/lib/seo/schemas";
import { SITE_URL } from "@/lib/seo/constants";

export const metadata: Metadata = {
  title: "Craftly Studio | Best Website Development Company in Vapi, Gujarat",
  description:
    "Craftly Studio is a website development & software company in Vapi, Gujarat. Custom websites, e-commerce, SEO company services & AI solutions for manufacturing, healthcare & local businesses.",
  keywords:
    "website development Vapi, web development company Vapi, website design company Vapi, best website developer Vapi, website designer Gujarat, digital agency Vapi, web design Vapi, custom website development Vapi, Next.js developer India, React developer Vapi, full stack developer Vapi, SEO services Vapi, SEO company Vapi, local SEO Gujarat, branding company Vapi, ecommerce development Vapi, AI solutions Vapi, business automation Vapi, web design near me, website designer near Daman, Silvassa web developer, web design Valsad, software company Vapi, software company in Vapi, IT company Vapi GIDC, industrial website design Vapi, factory website Gujarat, clinic website design Vapi, restaurant website design Vapi, hire website developer Vapi, affordable website development, Craftly Studio, Craftly Studio Vapi",
  alternates: {
    canonical: SITE_URL,
  },
};

const homeFaqs: FaqItem[] = [
  {
    question: "How much does a website cost in Vapi?",
    answer:
      "A clean 5-page business website starts at ₹15,000, while e-commerce stores start at ₹35,000 and custom web apps or CRMs are quoted by scope. You get a fixed-price proposal before we write a single line of code—no surprise add-ons.",
  },
  {
    question: "How long does it take to launch?",
    answer:
      "A standard business website takes 2 to 3 weeks from kickoff. E-commerce sites typically take 4 to 6 weeks, and custom portals or automation workflows take 6 to 10 weeks with weekly progress demos.",
  },
  {
    question: "Who owns the domain and website after launch?",
    answer:
      "You do—100%. Your domain, hosting account, and source code are registered in your business name. You are never locked into a proprietary platform or forced into an annual retainer just to keep your site online.",
  },
  {
    question: "What do you need from me to get started?",
    answer:
      "Just a 15-minute call to align on your goals, your logo or brand colors if you have them, and basic details about your services or products. We handle the copywriting structure, design, development, and technical SEO.",
  },
  {
    question: "What happens after the website goes live?",
    answer:
      "Every launch includes 30 days of free bug-fix support and a short handover walkthrough so your team can update text or photos easily. After that, you can manage it yourself or pick an optional monthly maintenance plan.",
  },
  {
    question: "Do you include SEO and WhatsApp lead integration?",
    answer:
      "Yes. Every website ships with fast mobile performance, Google Search Console setup, local Vapi/Gujarat schema markup, and direct WhatsApp & enquiry form routing so visitors can message or call you in one tap.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />
      <HeroSection />
      <TrustIndicators />
      <ProblemStatement />
      <ServicesSection />
      <IndustriesSection />
      <PortfolioSection />
     
      <FaqSection
        title="Frequently Asked Questions"
        subtitle="Common questions about website development in Vapi, Gujarat"
        faqs={homeFaqs}
      />
      <FinalCta />
    </>
  );
}
