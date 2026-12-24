import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, Sparkles } from "lucide-react";
import FaqSection from "@/components/sections/FaqSection";
import FinalCta from "@/components/sections/FinalCta";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { articleSchema, faqSchema } from "@/lib/seo/schemas";
import { buildMetadata } from "@/lib/seo/metadata";
import { INDUSTRIES } from "@/lib/seo/constants";
import { BLOG_POSTS, getBlogPost, getRelatedPosts } from "@/lib/blog/posts";
import { BlogCover } from "../components/BlogGrid";

// ─── Static Params ───────────────────────────────────────────────────────────

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

// ─── Metadata ────────────────────────────────────────────────────────────────

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    type: "article",
    article: {
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: [post.author],
      tags: post.tags,
    },
  });
}

// ─── Page Component ──────────────────────────────────────────────────────────

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const relatedPosts = getRelatedPosts(slug);
  const relevantIndustries = INDUSTRIES.filter((ind) =>
    ind.relatedServices.includes(post.serviceSlug)
  ).slice(0, 3);

  const formattedDate = new Date(post.datePublished).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.excerpt,
          slug: post.slug,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
          tags: post.tags,
          category: post.category,
          serviceSlug: post.serviceSlug,
        })}
      />
      {post.faqs.length > 0 && <JsonLd data={faqSchema(post.faqs)} />}

      {/* Compact Centred Article Hero */}
      <section className="pt-24 pb-12 md:pt-28 md:pb-14 bg-bg-inverse text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-0 w-96 h-96 bg-accent/15 rounded-full blur-[120px]" />
          <div className="absolute -bottom-24 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
          <div className="flex justify-center">
            <Breadcrumbs
              items={[
                { label: "Blog", href: "/blog" },
                { label: post.title, href: `/blog/${post.slug}` },
              ]}
              variant="light"
            />
          </div>

          <div className="max-w-3xl mx-auto mt-3">
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold mb-5">
              <Link
                href={`/services/${post.serviceSlug}`}
                className="px-3 py-1 rounded-full bg-accent/20 text-accent hover:bg-accent/30 uppercase tracking-wider font-bold transition-colors"
              >
                {post.category}
              </Link>
              <span className="inline-flex items-center gap-1.5 text-stone-300">
                <Calendar className="w-3.5 h-3.5 text-stone-400" />
                {formattedDate}
              </span>
              <span className="text-stone-500" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1.5 text-stone-300">
                <Clock className="w-3.5 h-3.5 text-stone-400" />
                {post.readTime} min read
              </span>
            </div>

            <h1 className="font-display text-3xl md:text-5xl font-extrabold text-white mb-5 leading-tight text-balance">
              {post.title}
            </h1>

            <p className="text-base md:text-xl text-stone-300 leading-relaxed mb-6 max-w-2xl mx-auto">
              {post.excerpt}
            </p>

            {post.tags.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full border border-white/15 bg-white/[0.05] text-xs font-medium text-stone-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Article Body + Sticky Editorial Sidebar */}
      <article className="py-12 md:py-16 bg-bg-primary">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Main Content */}
            <div className="lg:col-span-8 max-w-3xl">
              {post.takeaways && post.takeaways.length > 0 && (
                <div className="bg-[#fffdf9] border border-accent/25 rounded-3xl p-6 md:p-8 mb-10 shadow-[0_6px_24px_rgba(28,25,23,0.04)]">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-soft text-accent-strong text-xs font-bold uppercase tracking-wider mb-4">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Key Takeaways</span>
                  </div>
                  <ul className="space-y-3">
                    {post.takeaways.map((point, tIndex) => (
                      <li key={tIndex} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent-strong shrink-0 mt-0.5" />
                        <span className="text-base md:text-lg text-on-surface font-medium leading-relaxed">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {post.content.map((block, index) => (
                <section
                  key={`${block.heading}-${index}`}
                  id={`section-${index}`}
                  className="mb-10 md:mb-12 scroll-mt-28"
                >
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-on-surface mb-4 leading-snug">
                    {block.heading}
                  </h2>
                  {block.paragraphs?.map((paragraph, pIndex) => (
                    <p
                      key={pIndex}
                      className="text-base md:text-lg text-on-surface-variant leading-relaxed mb-4"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {block.list && (
                    <ul className="space-y-3 mt-3">
                      {block.list.map((item, liIndex) => (
                        <li key={liIndex} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-accent-strong shrink-0 mt-0.5" />
                          <span className="text-base md:text-lg text-on-surface-variant leading-relaxed">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Inline Service CTA */}
              <div className="bg-surface border border-outline rounded-3xl p-7 md:p-9 text-center mb-10">
                <p className="text-xs font-bold uppercase tracking-widest text-accent-strong mb-2">
                  Next Step
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-on-surface mb-3">
                  Need {post.category.toLowerCase()} in Vapi?
                </h3>
                <p className="text-sm md:text-base text-on-surface-variant mb-7 max-w-xl mx-auto leading-relaxed">
                  Tell us about your business and we&apos;ll send you a practical review of what will bring more enquiries &mdash; with a clear, fixed quote.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-3">
                  <Link
                    href="/contact"
                    className="group w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 bg-accent-strong hover:bg-[#bf3d14] active:scale-[0.98] text-white px-7 py-3.5 rounded-full font-bold text-sm md:text-base transition-all duration-200 shadow-md shadow-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    Get Free Audit
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href={`/services/${post.serviceSlug}`}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center bg-[#fffdf9] border border-outline hover:border-accent/40 text-on-surface px-7 py-3.5 rounded-full font-semibold text-sm md:text-base transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    Explore {post.category}
                  </Link>
                </div>
              </div>

              {/* Author / Publisher Card */}
              <div className="flex items-center justify-between flex-wrap gap-4 border-t border-outline pt-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-accent-soft flex items-center justify-center text-accent-strong font-display font-extrabold text-lg shrink-0">
                    C
                  </div>
                  <div>
                    <p className="font-display font-bold text-base text-on-surface">
                      {post.author}
                    </p>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Websites, local SEO, and business automation in Vapi, Gujarat.
                    </p>
                  </div>
                </div>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-strong hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" />
                  All guides
                </Link>
              </div>
            </div>

            {/* Sticky Editorial Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <nav
                aria-label="Table of contents"
                className="hidden lg:block rounded-2xl border border-outline bg-[#fffdf9] p-6 shadow-[0_4px_20px_rgba(28,25,23,0.03)]"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-accent-strong mb-4">
                  In This Guide
                </p>
                <ol className="space-y-2.5 text-sm">
                  {post.content.map((block, index) => (
                    <li key={`${block.heading}-toc-${index}`}>
                      <a
                        href={`#section-${index}`}
                        className="flex items-start gap-2.5 text-on-surface-variant hover:text-accent-strong transition-colors leading-snug"
                      >
                        <span className="text-xs font-mono font-bold text-accent-strong/80 mt-0.5 shrink-0">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{block.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="rounded-2xl border border-outline bg-[#fffdf9] p-6 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
                <p className="text-xs font-bold uppercase tracking-widest text-accent-strong mb-3">
                  Related Pages
                </p>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link
                      href={`/services/${post.serviceSlug}`}
                      className="flex items-center justify-between text-on-surface font-semibold hover:text-accent-strong transition-colors"
                    >
                      <span>{post.category}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-accent-strong" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/pricing"
                      className="flex items-center justify-between text-on-surface-variant hover:text-accent-strong transition-colors"
                    >
                      <span>Website Pricing &amp; Plans</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                  {relevantIndustries.map((ind) => (
                    <li key={ind.id}>
                      <Link
                        href={`/industries/${ind.slug}`}
                        className="flex items-center justify-between text-on-surface-variant hover:text-accent-strong transition-colors"
                      >
                        <span>{ind.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-accent/25 bg-accent-soft/60 p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-accent-strong mb-2">
                  Free Review
                </p>
                <h3 className="font-display text-lg font-bold text-on-surface mb-2">
                  Want us to check your website?
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-5">
                  Get a practical 15-minute review and fixed-scope quote within 48 hours.
                </p>
                <Link
                  href="/contact"
                  className="group w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-accent-strong hover:bg-[#bf3d14] active:scale-[0.98] text-white px-5 py-3 rounded-full font-bold text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  Get Free Audit
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* FAQ */}
      {post.faqs.length > 0 && (
        <FaqSection
          title="Frequently Asked Questions"
          subtitle={`Common questions about ${post.category.toLowerCase()} in Vapi, Gujarat`}
          faqs={post.faqs}
        />
      )}

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="py-14 md:py-20 bg-surface border-t border-outline/60">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-accent-strong mb-2">
                Keep Reading
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
                Related Articles
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((related) => {
                const relatedDate = new Date(related.datePublished).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                });
                return (
                  <Link
                    key={related.id}
                    href={`/blog/${related.slug}`}
                    className="group flex flex-col justify-between bg-[#fffdf9] border border-outline rounded-2xl p-5 md:p-6 hover:border-accent/40 shadow-[0_4px_20px_rgba(28,25,23,0.03)] hover:shadow-[0_12px_30px_rgba(28,25,23,0.06)] hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <div>
                      <BlogCover category={related.category} />

                      <span className="inline-block px-2.5 py-1 rounded-full bg-accent-soft text-accent-strong text-xs font-bold mb-3">
                        {related.category}
                      </span>

                      <h3 className="font-display text-lg md:text-xl font-bold text-on-surface leading-snug mb-2.5 group-hover:text-accent-strong transition-colors">
                        {related.title}
                      </h3>

                      <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                        {related.excerpt}
                      </p>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-4 pt-4 border-t border-outline/70">
                      <span className="text-xs font-medium text-on-surface-variant">
                        {relatedDate} &middot; {related.readTime} min
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-strong">
                        Read
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <FinalCta
        badge={post.category}
        headline={`Ready to put this ${post.category.toLowerCase()} guide into action?`}
        description="Let us review your current website and show you what will bring more enquiries in Vapi."
        ctaLabel="Get Free Audit"
        ctaHref={`/contact?service=${post.serviceSlug}`}
        secondaryLabel={`Explore ${post.category}`}
        secondaryHref={`/services/${post.serviceSlug}`}
      />
    </>
  );
}
