import { SITE_URL, SITE_NAME, BUSINESS_INFO, NEARBY_LOCATIONS } from "./constants";

// ─── Organization Schema ─────────────────────────────────────────────────────

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS_INFO.name,
    legalName: BUSINESS_INFO.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/craftly-studio-digital-agency-vapi-gujarat.jpg`,
    image: `${SITE_URL}/craftly-studio-digital-agency-vapi-gujarat.jpg`,
    description: BUSINESS_INFO.description,
    email: BUSINESS_INFO.email,
    ...(BUSINESS_INFO.phone ? { telephone: BUSINESS_INFO.phone } : {}),
    foundingDate: `${BUSINESS_INFO.foundingYear}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.streetAddress,
      addressLocality: BUSINESS_INFO.address.addressLocality,
      addressRegion: BUSINESS_INFO.address.addressRegion,
      postalCode: BUSINESS_INFO.address.postalCode,
      addressCountry: BUSINESS_INFO.address.addressCountry,
    },
    sameAs: Object.values(BUSINESS_INFO.socialLinks),
    contactPoint: {
      "@type": "ContactPoint",
      ...(BUSINESS_INFO.phone ? { telephone: BUSINESS_INFO.phone } : {}),
      contactType: "customer service",
      email: BUSINESS_INFO.email,
      availableLanguage: ["English", "Hindi", "Gujarati"],
    },
  };
}

// ─── LocalBusiness Schema ────────────────────────────────────────────────────

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#localbusiness`,
    name: BUSINESS_INFO.name,
    url: SITE_URL,
    image: `${SITE_URL}/craftly-studio-digital-agency-vapi-gujarat.jpg`,
    logo: `${SITE_URL}/craftly-studio-digital-agency-vapi-gujarat.jpg`,
    description: BUSINESS_INFO.description,
    email: BUSINESS_INFO.email,
    ...(BUSINESS_INFO.phone ? { telephone: BUSINESS_INFO.phone } : {}),
    priceRange: BUSINESS_INFO.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.streetAddress,
      addressLocality: BUSINESS_INFO.address.addressLocality,
      addressRegion: BUSINESS_INFO.address.addressRegion,
      postalCode: BUSINESS_INFO.address.postalCode,
      addressCountry: BUSINESS_INFO.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_INFO.geo.latitude,
      longitude: BUSINESS_INFO.geo.longitude,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
    areaServed: NEARBY_LOCATIONS.map((location) => ({
      "@type": "City",
      name: location,
    })),
    sameAs: Object.values(BUSINESS_INFO.socialLinks),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web Development Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Development" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "E-commerce Development" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Web Applications" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO Services" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Solutions" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business Automation" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Branding & UI/UX Design" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Landing Pages" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Software Development" } },
      ],
    },
  };
}

// ─── WebSite Schema ──────────────────────────────────────────────────────────

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: BUSINESS_INFO.shortDescription,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

// ─── Service Schema ──────────────────────────────────────────────────────────

interface ServiceSchemaInput {
  name: string;
  description: string;
  slug?: string;
  path?: string;
}

export function serviceSchema(service: ServiceSchemaInput) {
  const url = service.path
    ? `${SITE_URL}${service.path.startsWith("/") ? service.path : `/${service.path}`}`
    : `${SITE_URL}/services/${service.slug || ""}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}/#service`,
    name: service.name,
    description: service.description,
    url,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: {
      "@type": "City",
      name: "Vapi",
      containedInPlace: {
        "@type": "State",
        name: "Gujarat",
        containedInPlace: {
          "@type": "Country",
          name: "India",
        },
      },
    },
    serviceType: "Web Development",
  };
}

// ─── FAQ Schema ──────────────────────────────────────────────────────────────

export interface FaqItem {
  question: string;
  answer: string;
}

export function faqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

// ─── Breadcrumb Schema ───────────────────────────────────────────────────────

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// ─── Article Schema ──────────────────────────────────────────────────────────

interface ArticleSchemaInput {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified: string;
  image?: string;
  tags?: string[];
  category?: string;
  serviceSlug?: string;
}

export function articleSchema(article: ArticleSchemaInput) {
  const url = `${SITE_URL}/blog/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    inLanguage: "en-IN",
    image: article.image || `${SITE_URL}/craftly-studio-digital-agency-vapi-gujarat.jpg`,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    ...(article.category ? { articleSection: article.category } : {}),
    ...(article.serviceSlug
      ? { about: { "@id": `${SITE_URL}/services/${article.serviceSlug}/#service` } }
      : {}),
    ...(article.tags?.length ? { keywords: article.tags.join(", ") } : {}),
    author: {
      "@id": `${SITE_URL}/#organization`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

// ─── Blog Schema ─────────────────────────────────────────────────────────────

export function blogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog/#blog`,
    name: `${SITE_NAME} Blog`,
    url: `${SITE_URL}/blog`,
    description:
      "Expert insights on web development, local SEO, AI automation, and digital strategy for businesses in Vapi, Gujarat.",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    inLanguage: "en-IN",
  };
}

// ─── ContactPage Schema ──────────────────────────────────────────────────────

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact/#contactpage`,
    name: `Contact ${SITE_NAME}`,
    url: `${SITE_URL}/contact`,
    mainEntity: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

// ─── Industries Hub Schema ───────────────────────────────────────────────────

interface IndustryHubItem {
  name: string;
  slug: string;
  shortDescription: string;
}

export function industriesHubSchema(industries: IndustryHubItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/industries/#collection`,
    name: `Industries We Serve — ${SITE_NAME}`,
    url: `${SITE_URL}/industries`,
    description:
      "Custom websites, local SEO, and digital solutions tailored for manufacturing, healthcare, hospitality, real estate, education, and local businesses in Vapi & Gujarat.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: industries.map((industry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: industry.name,
        description: industry.shortDescription,
        url: `${SITE_URL}/industries/${industry.slug}`,
      })),
    },
  };
}

// ─── Person Schema ───────────────────────────────────────────────────────────

export interface PersonSchemaInput {
  name?: string;
  jobTitle?: string;
  url?: string;
  image?: string;
}

export function personSchema(person?: PersonSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#founder`,
    name: person?.name || "Craftly Studio Team",
    jobTitle: person?.jobTitle || "Founder & Technical Lead",
    worksFor: {
      "@id": `${SITE_URL}/#organization`,
    },
    url: person?.url || `${SITE_URL}/about`,
    image: person?.image || `${SITE_URL}/craftly-studio-digital-agency-vapi-gujarat.jpg`,
    sameAs: Object.values(BUSINESS_INFO.socialLinks),
  };
}

