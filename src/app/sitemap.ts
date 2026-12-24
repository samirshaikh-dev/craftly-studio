import type { MetadataRoute } from "next";
import {
  SITE_URL,
  SITE_RELEASE_DATE,
  SITE_OG_IMAGE,
  SERVICES,
  INDUSTRIES,
} from "@/lib/seo/constants";
import { BLOG_POSTS } from "@/lib/blog/posts";

// Stable release date for static pages to ensure search engine crawl trust
const STABLE_RELEASE_DATE = new Date(SITE_RELEASE_DATE);

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: STABLE_RELEASE_DATE,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [SITE_OG_IMAGE],
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: STABLE_RELEASE_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [SITE_OG_IMAGE],
    },
    {
      url: `${SITE_URL}/industries`,
      lastModified: STABLE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [SITE_OG_IMAGE],
    },
    {
      url: `${SITE_URL}/pricing`,
      lastModified: STABLE_RELEASE_DATE,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: STABLE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [SITE_OG_IMAGE],
    },
    {
      url: `${SITE_URL}/mission`,
      lastModified: STABLE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/portfolio`,
      lastModified: STABLE_RELEASE_DATE,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: STABLE_RELEASE_DATE,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: STABLE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/faq`,
      lastModified: STABLE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/sitemap`,
      lastModified: STABLE_RELEASE_DATE,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: STABLE_RELEASE_DATE,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/refund-policy`,
      lastModified: STABLE_RELEASE_DATE,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: STABLE_RELEASE_DATE,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const industryPages: MetadataRoute.Sitemap = INDUSTRIES.map((industry) => ({
    url: `${SITE_URL}/industries/${industry.slug}`,
    lastModified: STABLE_RELEASE_DATE,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...servicePages, ...industryPages, ...blogPages];
}
