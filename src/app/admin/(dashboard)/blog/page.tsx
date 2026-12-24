"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import type { BlogPost } from "@/types/blog";

interface FetchErrorInfo {
  message: string;
  detail?: string;
}

async function fetchApiErrorDetail(res: Response): Promise<string> {
  const requestId = res.headers.get("x-request-id") || res.headers.get("x-vercel-id");
  let bodyError = "";
  try {
    const json = (await res.json()) as { error?: string };
    if (typeof json.error === "string" && json.error.trim()) {
      bodyError = json.error.trim();
    }
  } catch {
    // Response body wasn't JSON
  }
  const parts = [`HTTP ${res.status}`];
  if (requestId) parts.push(`ID: ${requestId}`);
  if (bodyError) parts.push(bodyError);
  return parts.join(" · ");
}

function getBlogEndpoint(status: "all" | "published" | "draft"): string {
  return status === "all" ? "/api/admin/blog" : `/api/admin/blog?status=${status}`;
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<FetchErrorInfo | null>(null);
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadPosts = useCallback(async (targetFilter: "all" | "published" | "draft") => {
    setLoading(true);
    setFetchError(null);
    try {
      const res = await fetch(getBlogEndpoint(targetFilter));
      if (!res.ok) {
        const detail = await fetchApiErrorDetail(res);
        setFetchError({
          message: "The server couldn't return your blog posts.",
          detail,
        });
        return;
      }
      const data = (await res.json()) as { posts?: BlogPost[] };
      setPosts(Array.isArray(data.posts) ? data.posts : []);
    } catch (err) {
      console.error("Failed to fetch blog posts:", err);
      setFetchError({
        message: "The server couldn't return your blog posts.",
        detail: err instanceof Error ? err.message : "Request failed",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch(getBlogEndpoint(filter))
      .then(async (res) => {
        if (!res.ok) {
          const detail = await fetchApiErrorDetail(res);
          if (!cancelled) {
            setFetchError({
              message: "The server couldn't return your blog posts.",
              detail,
            });
          }
          return;
        }
        const data = (await res.json()) as { posts?: BlogPost[] };
        if (cancelled) return;
        setFetchError(null);
        setPosts(Array.isArray(data.posts) ? data.posts : []);
      })
      .catch((err) => {
        console.error("Failed to fetch blog posts:", err);
        if (!cancelled) {
          setFetchError({
            message: "The server couldn't return your blog posts.",
            detail: err instanceof Error ? err.message : "Request failed",
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [filter]);

  const controlsDisabled = loading || Boolean(fetchError);

  const handleFilterChange = (nextFilter: "all" | "published" | "draft") => {
    if (nextFilter === filter) return;
    setLoading(true);
    setFetchError(null);
    setFilter(nextFilter);
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/blog/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const detail = await fetchApiErrorDetail(res);
        throw new Error(detail);
      }
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Failed to delete post:", err);
      alert("Failed to delete post. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (timestamp: unknown): string => {
    if (!timestamp) return "—";
    try {
      if (typeof timestamp === "object" && timestamp !== null) {
        if ("toDate" in timestamp && typeof (timestamp as { toDate: unknown }).toDate === "function") {
          return (timestamp as { toDate: () => Date }).toDate().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          });
        }
        if ("seconds" in timestamp && typeof (timestamp as { seconds: unknown }).seconds === "number") {
          return new Date((timestamp as { seconds: number }).seconds * 1000).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          });
        }
      }
      const date = timestamp instanceof Date ? timestamp : new Date(timestamp as string | number);
      if (Number.isNaN(date.getTime())) return "—";
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    } catch {
      return "—";
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <h1 className="font-display text-3xl font-bold text-on-surface">Manage Blog</h1>
        <Link
          href="/admin/blog/new"
          className="bg-orange-700 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-orange-800 transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2"
        >
          <span className="material-symbols-outlined text-sm" aria-hidden="true">add</span> Create Post
        </Link>
      </div>

      <div className="flex items-center gap-2 mb-6">
        {(["all", "published", "draft"] as const).map((f) => (
          <button
            key={f}
            type="button"
            disabled={controlsDisabled}
            onClick={() => handleFilterChange(f)}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 ${
              filter === f
                ? "bg-orange-700 text-white"
                : "bg-surface border border-outline text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div
          className="bg-surface border border-outline rounded-2xl overflow-hidden"
          role="status"
          aria-busy="true"
          aria-label="Loading blog posts"
        >
          <div className="border-b border-outline px-6 py-4 flex items-center justify-between gap-4">
            <div className="h-3.5 w-24 bg-outline/70 rounded animate-pulse motion-reduce:animate-none" />
            <div className="h-3.5 w-20 bg-outline/50 rounded animate-pulse motion-reduce:animate-none hidden md:block" />
            <div className="h-3.5 w-16 bg-outline/50 rounded animate-pulse motion-reduce:animate-none hidden lg:block" />
            <div className="h-3.5 w-16 bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
          </div>
          <div className="divide-y divide-outline">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="px-6 py-4 flex items-center justify-between gap-4">
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="h-4 w-56 max-w-[65%] bg-outline/70 rounded animate-pulse motion-reduce:animate-none" />
                  <div className="h-3 w-72 max-w-[80%] bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
                </div>
                <div className="h-6 w-20 bg-outline/60 rounded-full animate-pulse motion-reduce:animate-none shrink-0" />
                <div className="flex items-center gap-2 shrink-0">
                  <div className="h-9 w-9 bg-outline/50 rounded-lg animate-pulse motion-reduce:animate-none" />
                  <div className="h-9 w-9 bg-outline/50 rounded-lg animate-pulse motion-reduce:animate-none" />
                </div>
              </div>
            ))}
          </div>
          <span className="sr-only">Loading blog posts…</span>
        </div>
      ) : fetchError ? (
        <div
          role="alert"
          className="bg-surface border border-outline rounded-2xl px-6 py-8 text-center space-y-2.5"
        >
          <span className="material-symbols-outlined text-4xl text-red-600" aria-hidden="true">
            cloud_off
          </span>
          <h2 className="font-display text-lg font-bold text-on-surface">
            Couldn&apos;t load blog posts
          </h2>
          <p className="text-on-surface-variant text-sm max-w-md mx-auto">
            {fetchError.message}
          </p>
          {fetchError.detail && (
            <p className="text-xs font-mono text-on-surface-variant/80">
              {fetchError.detail}
            </p>
          )}
          <div className="pt-1.5">
            <button
              type="button"
              onClick={() => void loadPosts(filter)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-700 text-white text-sm font-bold hover:bg-orange-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                refresh
              </span>
              <span>Try again</span>
            </button>
          </div>
        </div>
      ) : posts.length === 0 ? (
        <div className="bg-surface border border-outline rounded-2xl p-12 sm:p-16 text-center space-y-3">
          <span className="material-symbols-outlined text-5xl text-outline-variant" aria-hidden="true">
            article
          </span>
          <h2 className="font-display text-xl font-bold text-on-surface">
            {filter === "all" ? "No blog posts yet" : `No ${filter} posts yet`}
          </h2>
          <p className="text-on-surface-variant text-sm max-w-md mx-auto">
            {filter === "all"
              ? "Create your first article to start publishing content on Craftly Studio."
              : `There are currently no blog posts marked as "${filter}". Switch back to All to view your other posts.`}
          </p>
          <div className="pt-2">
            {filter === "all" ? (
              <Link
                href="/admin/blog/new"
                className="inline-flex items-center gap-2 bg-orange-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-orange-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2"
              >
                <span className="material-symbols-outlined text-sm" aria-hidden="true">add</span> Create your first post
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => handleFilterChange("all")}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-outline bg-white text-on-surface text-sm font-bold hover:border-orange-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 cursor-pointer"
              >
                Show all posts
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-surface border border-outline rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-outline">
                  <th className="px-6 py-4 text-sm font-bold text-on-surface-variant">Title</th>
                  <th className="px-6 py-4 text-sm font-bold text-on-surface-variant hidden md:table-cell">Category</th>
                  <th className="px-6 py-4 text-sm font-bold text-on-surface-variant hidden lg:table-cell">Author</th>
                  <th className="px-6 py-4 text-sm font-bold text-on-surface-variant hidden lg:table-cell">Date</th>
                  <th className="px-6 py-4 text-sm font-bold text-on-surface-variant">Status</th>
                  <th className="px-6 py-4 text-sm font-bold text-on-surface-variant text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id} className="border-b border-outline last:border-b-0 hover:bg-white transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-on-surface truncate max-w-[300px]">{post.title}</p>
                      <p className="text-sm text-on-surface-variant truncate max-w-[300px] mt-0.5">{post.excerpt}</p>
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <span className="text-sm text-on-surface-variant">{post.category}</span>
                    </td>
                    <td className="px-6 py-4 hidden lg:table-cell">
                      <span className="text-sm text-on-surface-variant">{post.author}</span>
                    </td>
                    <td className="px-6 py-4 hidden lg:table-cell">
                      <span className="text-sm text-on-surface-variant">{formatDate(post.createdAt)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${
                          post.status === "published"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/blog/${post.slug}/edit`}
                          className="w-9 h-9 rounded-lg bg-outline/50 flex items-center justify-center text-on-surface-variant hover:bg-orange-700 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700"
                          title="Edit"
                          aria-label={`Edit ${post.title}`}
                        >
                          <span className="material-symbols-outlined text-lg" aria-hidden="true">edit</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(post.id, post.title)}
                          disabled={deletingId === post.id}
                          className="w-9 h-9 rounded-lg bg-outline/50 flex items-center justify-center text-on-surface-variant hover:bg-red-600 hover:text-white transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                          title="Delete"
                          aria-label={`Delete ${post.title}`}
                        >
                          {deletingId === post.id ? (
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin motion-reduce:animate-none" />
                          ) : (
                            <span className="material-symbols-outlined text-lg" aria-hidden="true">delete</span>
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
