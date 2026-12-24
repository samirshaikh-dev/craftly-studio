import {
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_OG_IMAGE,
  BUSINESS_INFO,
  NEARBY_LOCATIONS,
  SERVICE_TYPE_MAP,
  AGENCY_KNOWS_ABOUT,
  SERVICES,
} from "./constants";

const ORGANIZATION_LOGO = {
  "@type": "ImageObject",
  "@id": `${SITE_URL}/#logo`,
  url: SITE_OG_IMAGE,
  contentUrl: SITE_OG_IMAGE,
  width: 1200,
  height: 630,
  caption: `${SITE_NAME} — Web Development & Digital Solutions in Vapi, Gujarat`,
};

const AREA_SERVED_PLACES = NEARBY_LOCATIONS.map((location) => ({
  "@type": "City",
  name: location,
  containedInPlace: {
    "@type": "Country",
    name: "India",
  },
}));

// ─── Organization Schema ─────────────────────────────────────────────────────

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS_INFO.name,
    legalName: BUSINESS_INFO.legalName,
    url: SITE_URL,
    slogan: SITE_TAGLINE,
    logo: ORGANIZATION_LOGO,
    image: ORGANIZATION_LOGO,
    description: BUSINESS_INFO.description,
    email: BUSINESS_INFO.email,
    ...(BUSINESS_INFO.phone ? { telephone: BUSINESS_INFO.phone } : {}),
    foundingDate: `${BUSINESS_INFO.foundingYear}`,
    foundingLocation: {
      "@type": "Place",
      name: "Vapi, Gujarat, India",
      address: {
        "@type": "PostalAddress",
        addressLocality: BUSINESS_INFO.address.addressLocality,
        addressRegion: BUSINESS_INFO.address.addressRegion,
        postalCode: BUSINESS_INFO.address.postalCode,
        addressCountry: BUSINESS_INFO.address.addressCountry,
      },
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.streetAddress,
      addressLocality: BUSINESS_INFO.address.addressLocality,
      addressRegion: BUSINESS_INFO.address.addressRegion,
      postalCode: BUSINESS_INFO.address.postalCode,
      addressCountry: BUSINESS_INFO.address.addressCountry,
    },
    areaServed: AREA_SERVED_PLACES,
    knowsAbout: [...AGENCY_KNOWS_ABOUT],
    sameAs: Object.values(BUSINESS_INFO.socialLinks),
    contactPoint: {
      "@type": "ContactPoint",
      ...(BUSINESS_INFO.phone ? { telephone: BUSINESS_INFO.phone } : {}),
      contactType: "customer service",
      email: BUSINESS_INFO.email,
      areaServed: "IN",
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
    image: ORGANIZATION_LOGO,
    logo: ORGANIZATION_LOGO,
    description: BUSINESS_INFO.description,
    email: BUSINESS_INFO.email,
    ...(BUSINESS_INFO.phone ? { telephone: BUSINESS_INFO.phone } : {}),
    priceRange: BUSINESS_INFO.priceRange,
    parentOrganization: {
      "@id": `${SITE_URL}/#organization`,
    },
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
    areaServed: AREA_SERVED_PLACES,
    knowsAbout: [...AGENCY_KNOWS_ABOUT],
    sameAs: Object.values(BUSINESS_INFO.socialLinks),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web Development & Digital Solutions",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${SITE_URL}/services/${service.slug}/#service`,
          name: service.name,
          url: `${SITE_URL}/services/${service.slug}`,
        },
      })),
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
    alternateName: "Craftly Studio Vapi",
    url: SITE_URL,
    inLanguage: "en-IN",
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
  serviceType?: string;
}

export function serviceSchema(service: ServiceSchemaInput) {
  const url = service.path
    ? `${SITE_URL}${service.path.startsWith("/") ? service.path : `/${service.path}`}`
    : `${SITE_URL}/services/${service.slug || ""}`;

  const resolvedServiceType =
    service.serviceType ||
    (service.slug && SERVICE_TYPE_MAP[service.slug]) ||
    "Web Development & Digital Solutions";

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
    areaServed: AREA_SERVED_PLACES,
    serviceType: resolvedServiceType,
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE_URL}/contact`,
      availableLanguage: ["English", "Hindi", "Gujarati"],
    },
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
    "@id": `${url}/#article`,
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    isPartOf: {
      "@id": `${SITE_URL}/blog/#blog`,
    },
    inLanguage: "en-IN",
    image: article.image
      ? {
          "@type": "ImageObject",
          url: article.image,
          width: 1200,
          height: 630,
        }
      : ORGANIZATION_LOGO,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    ...(article.category ? { articleSection: article.category } : {}),
    ...(article.serviceSlug
      ? { about: { "@id": `${SITE_URL}/services/${article.serviceSlug}/#service` } }
      : {}),
    ...(article.tags?.length ? { keywords: article.tags.join(", ") } : {}),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "article section h2", "article section p:first-of-type"],
    },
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
    image: person?.image || SITE_OG_IMAGE,
    sameAs: Object.values(BUSINESS_INFO.socialLinks),
  };
}

// ─── AboutPage Schema ────────────────────────────────────────────────────────

export function aboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}/about/#aboutpage`,
    name: `About ${SITE_NAME}`,
    url: `${SITE_URL}/about`,
    description: BUSINESS_INFO.description,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntity: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

// ─── Pricing OfferCatalog Schema ─────────────────────────────────────────────

export interface PricingOfferInput {
  name: string;
  description: string;
  priceInr: number;
  isStartingFrom?: boolean;
}

export function pricingOfferCatalogSchema(offers: PricingOfferInput[]) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/pricing/#pricingpage`,
    name: `Website Development & Software Pricing — ${SITE_NAME}`,
    url: `${SITE_URL}/pricing`,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    mainEntity: {
      "@type": "OfferCatalog",
      name: `${SITE_NAME} Packages & Pricing`,
      itemListElement: offers.map((offer) => ({
        "@type": "Offer",
        name: offer.name,
        description: offer.description,
        url: `${SITE_URL}/pricing`,
        availability: "https://schema.org/InStock",
        seller: {
          "@id": `${SITE_URL}/#organization`,
        },
        priceSpecification: offer.isStartingFrom
          ? {
              "@type": "PriceSpecification",
              minPrice: offer.priceInr,
              priceCurrency: "INR",
            }
          : {
              "@type": "PriceSpecification",
              price: offer.priceInr,
              priceCurrency: "INR",
            },
      })),
    },
  };
}

