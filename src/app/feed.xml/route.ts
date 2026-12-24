import { BLOG_POSTS } from "@/lib/blog/posts";
import {
  BUSINESS_INFO,
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_RELEASE_DATE,
  SITE_OG_IMAGE,
} from "@/lib/seo/constants";

export async function GET(): Promise<Response> {
  const sortedPosts = [...BLOG_POSTS].sort(
    (a, b) => new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime()
  );

  const latestTimestamp = sortedPosts.reduce((latest, post) => {
    const modTime = new Date(post.dateModified).getTime();
    return modTime > latest ? modTime : latest;
  }, 0);

  const lastBuildDate = latestTimestamp
    ? new Date(latestTimestamp).toUTCString()
    : new Date(SITE_RELEASE_DATE).toUTCString();

  const feedItems = sortedPosts.map((post) => {
    const postUrl = `${SITE_URL}/blog/${post.slug}`;
    const pubDate = new Date(post.datePublished).toUTCString();

    return `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <description><![CDATA[${post.excerpt}]]></description>
      <category><![CDATA[${post.category}]]></category>
      <author>${BUSINESS_INFO.email} (${post.author})</author>
      <pubDate>${pubDate}</pubDate>
    </item>`;
  }).join("");

  const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME} Blog</title>
    <link>${SITE_URL}</link>
    <description>${SITE_TAGLINE} — Web Development, Local SEO, and AI Automation in Vapi, Gujarat.</description>
    <language>en-IN</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
    <image>
      <url>${SITE_OG_IMAGE}</url>
      <title>${SITE_NAME} Blog</title>
      <link>${SITE_URL}</link>
    </image>
    ${feedItems}
  </channel>
</rss>`.trim();

  return new Response(rssFeed, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
