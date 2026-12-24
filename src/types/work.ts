export interface CaseStudy {
  id: string;
  title: string;
  slug: string;
  badge: string;
  problem: string;
  approach: string;
  highlights: string[];
  tags: string[];
  image: string;
  ctaHref: string;
  status: "draft" | "published";
  featured: boolean;
  order: number;
  createdAt: unknown;
  updatedAt: unknown;
}

export interface CaseStudyFormData {
  title: string;
  slug: string;
  badge: string;
  problem: string;
  approach: string;
  highlights: string[];
  tags: string[];
  image: string;
  ctaHref?: string;
  status: "draft" | "published";
  featured?: boolean;
  order?: number;
}
