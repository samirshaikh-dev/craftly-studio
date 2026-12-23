import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Rss } from "lucide-react";
import FinalCta from "@/components/sections/FinalCta";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo/metadata";
import { blogSchema } from "@/lib/seo/schemas";
import { BLOG_POSTS } from "@/lib/blog/posts";
import BlogGrid, { type BlogPostSummary } from "./components/BlogGrid";

export const metadata: Metadata = buildMetadata({
  title: "Blog — Web, Local SEO & Growth Guides",
  description:
    "Practical guides on website costs, Google Maps rankings, local SEO, and AI automation — written for businesses in Vapi and South Gujarat.",
  path: "/blog",
});

export default function BlogPage() {
  const sortedPosts: BlogPostSummary[] = [...BLOG_POSTS]
    .sort(
      (a, b) =>
        new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime()
    )
    .map((post) => ({
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      datePublished: post.datePublished,
      readTime: post.readTime,
      takeaways: post.takeaways,
    }));

  return (
    <>
      <JsonLd data={blogSchema()} />

      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-bg-inverse text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />
          <div className="absolute -bottom-24 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <Breadcrumbs
            items={[{ label: "Blog", href: "/blog" }]}
            variant="light"
          />
          <div className="max-w-3xl mt-4">
            <p className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
              Guides &amp; Local Insights
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-extrabold mb-6 leading-tight text-balance">
              Practical web &amp; SEO guides for{" "}
              <span className="text-accent">Vapi businesses</span>.
            </h1>
            <p className="text-lg md:text-xl text-stone-300 leading-relaxed mb-8">
              Clear answers on website costs, Google Maps rankings, and getting more enquiries &mdash; written in plain language.
            </p>
     
          </div>
        </div>
      </section>

      {/* Filterable Articles Grid */}
      <section className="py-14 md:py-20 bg-bg-primary">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <BlogGrid posts={sortedPosts} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
