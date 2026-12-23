import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "./constants";

interface ArticleOpenGraphOptions {
  publishedTime: string;
  modifiedTime: string;
  authors?: string[];
  tags?: string[];
}

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  noIndex?: boolean;
  keywords?: string[];
  type?: "website" | "article";
  article?: ArticleOpenGraphOptions;
}

/**
 * Builds a consistent Metadata object for any page.
 * Uses the Next.js Metadata API format.
 */
export function buildMetadata({
  title,
  description,
  path,
  ogImage,
  noIndex = false,
  type = "website",
  article,
}: BuildMetadataOptions): Metadata {
  const url = `${SITE_URL}${path}`;
  const image = ogImage || `${SITE_URL}/craftly-studio-digital-agency-vapi-gujarat.jpg`;

  const openGraph: Metadata["openGraph"] =
    type === "article" && article
      ? {
          title,
          description,
          url,
          siteName: SITE_NAME,
          locale: "en_IN",
          type: "article",
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime,
          ...(article.authors ? { authors: article.authors } : {}),
          ...(article.tags ? { tags: article.tags } : {}),
          images: [
            {
              url: image,
              width: 1200,
              height: 630,
              alt: `${title} - ${SITE_NAME}`,
            },
          ],
        }
      : {
          title,
          description,
          url,
          siteName: SITE_NAME,
          locale: "en_IN",
          type: "website",
          images: [
            {
              url: image,
              width: 1200,
              height: 630,
              alt: `${title} - ${SITE_NAME}`,
            },
          ],
        };

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
