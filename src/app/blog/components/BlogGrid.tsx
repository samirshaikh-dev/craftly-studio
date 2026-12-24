"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Monitor,
  Search,
  ShoppingCart,
  Sparkles,
} from "lucide-react";

export interface BlogPostSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  datePublished: string;
  readTime: number;
  coverImage?: string;
  takeaways?: string[];
}

interface BlogGridProps {
  posts: BlogPostSummary[];
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function CategoryIcon({ category }: { category: string }) {
  switch (category) {
    case "E-commerce":
      return <ShoppingCart className="w-5 h-5 text-accent-strong" />;
    case "Local SEO":
      return <Search className="w-5 h-5 text-accent-strong" />;
    case "Websites":
      return <Monitor className="w-5 h-5 text-accent-strong" />;
    default:
      return (
        <span className="w-7 h-7 bg-accent-strong rounded-lg flex items-center justify-center text-white font-display font-extrabold text-sm">
          C
        </span>
      );
  }
}

export function BlogCover({
  category,
  coverImage,
  className = "mb-4",
}: {
  category: string;
  coverImage?: string;
  className?: string;
}) {
  const [imageError, setImageError] = useState(false);

  if (coverImage && !imageError) {
    return (
      <div
        aria-hidden="true"
        className={`aspect-video w-full rounded-xl overflow-hidden bg-accent-soft border border-accent/15 ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={coverImage}
          alt=""
          onError={() => setImageError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`aspect-video w-full rounded-xl bg-gradient-to-br from-accent-soft via-[#fff6f1] to-surface border border-accent/20 relative overflow-hidden flex flex-col items-center justify-center gap-2 ${className}`}
    >
      <div className="w-11 h-11 rounded-xl bg-white/90 border border-accent/20 shadow-xs flex items-center justify-center">
        <CategoryIcon category={category} />
      </div>
      <span className="text-xs font-bold text-accent-strong tracking-wide">
        {category}
      </span>
    </div>
  );
}

export default function BlogGrid({ posts }: BlogGridProps) {
  const featuredPost = posts[0] ?? null;
  const gridPosts = posts.slice(1);

  return (
    <div>

      {/* Featured Guide Spotlight */}
      {featuredPost && (
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="group block mb-10 bg-[#fffdf9] border border-accent/30 rounded-3xl p-6 md:p-8 shadow-[0_12px_36px_rgba(217,72,26,0.07)] hover:border-accent/55 hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
            <div className="lg:col-span-5">
              <BlogCover
                category={featuredPost.category}
                coverImage={featuredPost.coverImage}
                className="mb-0"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-soft text-accent-strong border border-accent/20 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Featured Guide
                  </span>
                  <span className="px-3 py-1 rounded-full bg-surface border border-outline text-xs font-semibold text-on-surface">
                    {featuredPost.category}
                  </span>
                </div>

                <h2 className="font-display text-2xl md:text-3xl font-extrabold text-on-surface leading-tight mb-3 group-hover:text-accent-strong transition-colors">
                  {featuredPost.title}
                </h2>

                <p className="text-sm md:text-base text-on-surface-variant leading-relaxed mb-5">
                  {featuredPost.excerpt}
                </p>

                {featuredPost.takeaways && featuredPost.takeaways.length > 0 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {featuredPost.takeaways.slice(0, 2).map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs md:text-sm text-on-surface leading-relaxed bg-surface/70 border border-outline/80 rounded-2xl px-3.5 py-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent-strong shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline/70">
                <span className="text-xs md:text-sm font-medium text-on-surface-variant">
                  {formatDate(featuredPost.datePublished)} &middot; {featuredPost.readTime} min
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm md:text-base font-bold text-accent-strong">
                  Read
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Articles Grid */}
      {gridPosts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridPosts.map((post) => (
            <Link
              href={`/blog/${post.slug}`}
              key={post.id}
              className="group flex flex-col justify-between bg-[#fffdf9] border border-outline rounded-2xl p-5 md:p-6 hover:border-accent/40 shadow-[0_4px_20px_rgba(28,25,23,0.03)] hover:shadow-[0_12px_30px_rgba(28,25,23,0.06)] hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
            >
              <div>
                <BlogCover category={post.category} coverImage={post.coverImage} />

                <span className="inline-block px-2.5 py-1 rounded-full bg-accent-soft text-accent-strong text-xs font-bold mb-3">
                  {post.category}
                </span>

                <h3 className="font-display text-lg md:text-xl font-bold text-on-surface leading-snug mb-2.5 group-hover:text-accent-strong transition-colors">
                  {post.title}
                </h3>

                <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-auto flex items-center justify-between gap-4 pt-4 border-t border-outline/70">
                <span className="text-xs font-medium text-on-surface-variant">
                  {formatDate(post.datePublished)} &middot; {post.readTime} min
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-strong">
                  Read
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
