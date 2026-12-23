"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Sparkles } from "lucide-react";

export interface BlogPostSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  datePublished: string;
  readTime: number;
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

export default function BlogGrid({ posts }: BlogGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((post) => post.category)));
    return ["All", ...unique];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") return posts;
    return posts.filter((post) => post.category === selectedCategory);
  }, [posts, selectedCategory]);

  const showFeatured = selectedCategory === "All" && filteredPosts.length > 0;
  const featuredPost = showFeatured ? filteredPosts[0] : null;
  const gridPosts = showFeatured ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div>
      {/* Category Filter Bar */}
      {categories.length > 2 && (
        <div
          className="flex flex-wrap items-center gap-2.5 mb-10"
          role="group"
          aria-label="Filter articles by category"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary ${
                  isActive
                    ? "bg-accent-strong text-white shadow-sm"
                    : "bg-surface text-on-surface-variant border border-outline hover:border-accent/35 hover:text-on-surface"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Featured Guide Spotlight */}
      {featuredPost && (
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="group block mb-10 bg-[#fffdf9] border border-accent/30 rounded-3xl p-7 md:p-10 shadow-[0_12px_36px_rgba(217,72,26,0.07)] hover:border-accent/55 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
        >
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-soft text-accent-strong border border-accent/20 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Featured Guide
            </span>
            <span className="px-3 py-1 rounded-full bg-surface border border-outline text-xs font-semibold text-on-surface">
              {featuredPost.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-on-surface-variant">
              <Clock className="w-3.5 h-3.5" />
              {featuredPost.readTime} min read
            </span>
          </div>

          <h2 className="font-display text-2xl md:text-4xl font-extrabold text-on-surface leading-tight mb-4 group-hover:text-accent-strong transition-colors max-w-4xl">
            {featuredPost.title}
          </h2>

          <p className="text-base md:text-lg text-on-surface-variant leading-relaxed mb-6 max-w-3xl">
            {featuredPost.excerpt}
          </p>

          {featuredPost.takeaways && featuredPost.takeaways.length > 0 && (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-7 max-w-4xl">
              {featuredPost.takeaways.slice(0, 2).map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-on-surface leading-relaxed bg-surface/70 border border-outline/80 rounded-2xl px-4 py-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-accent-strong shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-outline/70">
            <span className="text-sm font-medium text-on-surface-variant">
              Published {formatDate(featuredPost.datePublished)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm md:text-base font-bold text-accent-strong">
              Read guide
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      )}

      {/* Articles Grid */}
      {gridPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridPosts.map((post) => (
            <Link
              href={`/blog/${post.slug}`}
              key={post.id}
              className="group flex flex-col justify-between bg-[#fffdf9] border border-outline rounded-2xl p-6 md:p-7 hover:border-accent/40 shadow-[0_4px_20px_rgba(28,25,23,0.03)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded-full bg-accent-soft text-accent-strong text-xs font-bold">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-on-surface-variant">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime} min read
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-on-surface leading-snug mb-3 group-hover:text-accent-strong transition-colors">
                  {post.title}
                </h3>

                <p className="text-sm md:text-base text-on-surface-variant leading-relaxed line-clamp-3 mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-outline/70">
                <span className="text-xs font-medium text-on-surface-variant">
                  {formatDate(post.datePublished)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-strong">
                  Read article
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        !featuredPost && (
          <div className="rounded-3xl border border-outline bg-[#fffdf9] p-10 text-center">
            <p className="font-display text-xl font-bold text-on-surface mb-2">
              No articles in this category yet
            </p>
            <p className="text-sm md:text-base text-on-surface-variant mb-6">
              Browse all our web, local SEO, and business automation guides instead.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className="inline-flex items-center justify-center bg-accent-strong hover:bg-[#bf3d14] text-white px-6 py-3 rounded-full font-bold text-sm transition-colors cursor-pointer active:scale-[0.98]"
            >
              Show all articles
            </button>
          </div>
        )
      )}
    </div>
  );
}
