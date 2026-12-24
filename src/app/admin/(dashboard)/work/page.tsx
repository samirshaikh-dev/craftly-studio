"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Loader2,
  CloudOff,
  RotateCcw,
  Briefcase,
  Star,
} from "lucide-react";
import type { CaseStudy, CaseStudyFormData } from "@/types/work";

type FilterStatus = "all" | "published" | "draft";

interface FetchErrorInfo {
  message: string;
  detail?: string;
}

interface FormState {
  title: string;
  slug: string;
  badge: string;
  problem: string;
  approach: string;
  highlightsText: string;
  tagsText: string;
  image: string;
  ctaHref: string;
  status: "draft" | "published";
  featured: boolean;
  order: string;
}

const EMPTY_FORM: FormState = {
  title: "",
  slug: "",
  badge: "",
  problem: "",
  approach: "",
  highlightsText: "",
  tagsText: "",
  image: "",
  ctaHref: "/contact?service=website-development",
  status: "draft",
  featured: false,
  order: "0",
};

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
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

export default function AdminWorkPage() {
  const [items, setItems] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<FetchErrorInfo | null>(null);
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CaseStudy | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const showNotification = useCallback(
    (message: string, type: "success" | "error" = "success") => {
      setNotification({ message, type });
      setTimeout(() => setNotification(null), 4000);
    },
    []
  );

  const loadItems = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const res = await fetch("/api/admin/work");
      if (!res.ok) {
        const detail = await fetchApiErrorDetail(res);
        setFetchError({
          message: "The server couldn't return your case studies.",
          detail,
        });
        return;
      }
      const data = (await res.json()) as { caseStudies?: CaseStudy[] };
      setItems(Array.isArray(data.caseStudies) ? data.caseStudies : []);
    } catch (err) {
      console.error("Error fetching case studies:", err);
      setFetchError({
        message: "The server couldn't return your case studies.",
        detail: err instanceof Error ? err.message : "Request failed",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/work")
      .then(async (res) => {
        if (!res.ok) {
          const detail = await fetchApiErrorDetail(res);
          if (active) {
            setFetchError({
              message: "The server couldn't return your case studies.",
              detail,
            });
          }
          return;
        }
        const data = (await res.json()) as { caseStudies?: CaseStudy[] };
        if (!active) return;
        setFetchError(null);
        setItems(Array.isArray(data.caseStudies) ? data.caseStudies : []);
      })
      .catch((err) => {
        console.error("Error fetching case studies:", err);
        if (active) {
          setFetchError({
            message: "The server couldn't return your case studies.",
            detail: err instanceof Error ? err.message : "Request failed",
          });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const controlsDisabled = loading || Boolean(fetchError);

  const counts = useMemo(
    () => ({
      all: items.length,
      published: items.filter((i) => i.status === "published").length,
      draft: items.filter((i) => i.status === "draft").length,
    }),
    [items]
  );

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (filter !== "all" && item.status !== filter) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [items, filter, search]);

  const openCreateDrawer = () => {
    setEditingItem(null);
    setForm(EMPTY_FORM);
    setSlugTouched(false);
    setFormError(null);
    setDrawerOpen(true);
  };

  const openEditDrawer = (item: CaseStudy) => {
    setEditingItem(item);
    setForm({
      title: item.title,
      slug: item.slug,
      badge: item.badge,
      problem: item.problem,
      approach: item.approach,
      highlightsText: (item.highlights || []).join("\n"),
      tagsText: (item.tags || []).join(", "),
      image: item.image || "",
      ctaHref: item.ctaHref || "/contact?service=website-development",
      status: item.status,
      featured: Boolean(item.featured),
      order: String(item.order ?? 0),
    });
    setSlugTouched(true);
    setFormError(null);
    setDrawerOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (saving) return;
    setFormError(null);

    const parsedOrder = Number.parseInt(form.order, 10);
    const payload: CaseStudyFormData = {
      title: form.title.trim(),
      slug: (form.slug || toSlug(form.title)).trim(),
      badge: form.badge.trim(),
      problem: form.problem.trim(),
      approach: form.approach.trim(),
      highlights: form.highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      tags: form.tagsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      image: form.image.trim(),
      ctaHref: form.ctaHref.trim(),
      status: form.status,
      featured: form.featured,
      order: Number.isNaN(parsedOrder) || parsedOrder < 0 ? 0 : parsedOrder,
    };

    setSaving(true);
    try {
      const endpoint = editingItem
        ? `/api/admin/work/${encodeURIComponent(editingItem.id)}`
        : "/api/admin/work";
      const res = await fetch(endpoint, {
        method: editingItem ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const json = (await res.json().catch(() => null)) as {
          error?: string;
          details?: Record<string, string[] | undefined>;
        } | null;
        const firstFieldError = json?.details
          ? Object.values(json.details).flat().find(Boolean)
          : undefined;
        setFormError(firstFieldError || json?.error || `Request failed (HTTP ${res.status})`);
        return;
      }

      setDrawerOpen(false);
      showNotification(editingItem ? "Case study updated" : "Case study created");
      await loadItems();
    } catch (err) {
      console.error("Error saving case study:", err);
      setFormError(err instanceof Error ? err.message : "Failed to save case study");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: CaseStudy) => {
    if (!window.confirm(`Delete "${item.title}"? This cannot be undone.`)) return;
    setDeletingId(item.id);
    try {
      const res = await fetch(`/api/admin/work/${encodeURIComponent(item.id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const detail = await fetchApiErrorDetail(res);
        throw new Error(detail);
      }
      setItems((prev) => prev.filter((i) => i.id !== item.id));
      showNotification("Case study deleted");
    } catch (err) {
      console.error("Failed to delete case study:", err);
      showNotification("Failed to delete case study", "error");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {notification && (
        <div
          role="status"
          className={`fixed top-6 right-6 z-50 px-4 py-2.5 rounded-xl shadow-lg border text-sm font-bold ${
            notification.type === "success"
              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
              : "bg-red-50 text-red-700 border-red-200"
          }`}
        >
          {notification.message}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-on-surface">
            Case Studies
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Manage portfolio demos and case studies shown on your Work page.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateDrawer}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-700 px-4 py-2 text-sm font-bold text-white hover:bg-orange-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>New Case Study</span>
        </button>
      </div>

      {/* Filters & search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface border border-outline rounded-2xl p-4">
        <div className="flex flex-wrap items-center gap-2">
          {(["all", "published", "draft"] as const).map((f) => {
            const count = controlsDisabled ? "–" : counts[f];
            const isActive = filter === f;
            return (
              <button
                key={f}
                type="button"
                disabled={controlsDisabled}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 ${
                  isActive
                    ? "bg-orange-700 text-white"
                    : "bg-white border border-outline text-on-surface-variant hover:text-on-surface hover:border-orange-700/40"
                }`}
              >
                <span>{f.charAt(0).toUpperCase() + f.slice(1)}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-surface text-on-surface-variant font-bold"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search
            className="w-4 h-4 absolute left-3 top-2.5 text-on-surface-variant"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            disabled={controlsDisabled}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search case studies"
            aria-label="Search case studies"
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-outline bg-white text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>
      </div>

      {/* Main content */}
      {loading ? (
        <div
          className="bg-surface border border-outline rounded-2xl overflow-hidden shadow-sm"
          role="status"
          aria-busy="true"
          aria-label="Loading case studies"
        >
          <div className="divide-y divide-outline">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="px-5 py-3.5 flex items-center justify-between gap-4">
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="h-4 w-52 max-w-[65%] bg-outline/70 rounded animate-pulse motion-reduce:animate-none" />
                  <div className="h-3 w-36 max-w-[45%] bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
                </div>
                <div className="h-6 w-20 bg-outline/60 rounded-full animate-pulse motion-reduce:animate-none shrink-0" />
                <div className="flex items-center gap-2 shrink-0">
                  <div className="h-8 w-8 bg-outline/50 rounded-lg animate-pulse motion-reduce:animate-none" />
                  <div className="h-8 w-8 bg-outline/50 rounded-lg animate-pulse motion-reduce:animate-none" />
                </div>
              </div>
            ))}
          </div>
          <span className="sr-only">Loading case studies…</span>
        </div>
      ) : fetchError ? (
        <div
          role="alert"
          className="bg-surface border border-outline rounded-2xl px-6 py-8 text-center space-y-2.5"
        >
          <CloudOff className="w-9 h-9 text-red-600 mx-auto" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-on-surface">
            Couldn&apos;t load case studies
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
              onClick={() => void loadItems()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-700 text-white text-sm font-bold hover:bg-orange-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Try again</span>
            </button>
          </div>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-surface border border-outline rounded-2xl p-12 text-center space-y-3">
          <Briefcase className="w-10 h-10 text-outline-variant mx-auto" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-on-surface">
            {search.trim()
              ? "No matching case studies"
              : filter !== "all"
              ? `No ${filter} case studies yet`
              : "No case studies yet"}
          </h2>
          <p className="text-on-surface-variant text-sm max-w-md mx-auto">
            {search.trim()
              ? `No case studies match "${search.trim()}". Try another keyword.`
              : filter !== "all"
              ? `There are no case studies marked as "${filter}". Switch back to All to see the rest.`
              : "Add your first concept demo or client case study to showcase your work."}
          </p>
          <div className="pt-2">
            {search.trim() ? (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="px-4 py-2 rounded-xl border border-outline bg-white text-on-surface text-sm font-bold hover:border-orange-700 transition-colors cursor-pointer"
              >
                Clear search
              </button>
            ) : filter !== "all" ? (
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="px-4 py-2 rounded-xl border border-outline bg-white text-on-surface text-sm font-bold hover:border-orange-700 transition-colors cursor-pointer"
              >
                Show all case studies
              </button>
            ) : (
              <button
                type="button"
                onClick={openCreateDrawer}
                className="inline-flex items-center gap-2 rounded-xl bg-orange-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-orange-800 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Create your first case study</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-surface border border-outline rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline bg-white/50 text-xs font-extrabold uppercase tracking-wider text-on-surface-variant">
                  <th className="px-5 py-3">Case Study</th>
                  <th className="px-5 py-3 hidden md:table-cell">Tags</th>
                  <th className="px-5 py-3 hidden sm:table-cell">Order</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline text-sm">
                {filteredItems.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-white/80 transition-colors cursor-pointer"
                    onClick={() => openEditDrawer(item)}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-on-surface">{item.title}</span>
                        {item.featured && (
                          <Star
                            className="w-3.5 h-3.5 text-orange-700 fill-orange-700 shrink-0"
                            aria-label="Featured"
                          />
                        )}
                      </div>
                      <p className="text-xs text-on-surface-variant mt-0.5">
                        {item.badge}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {item.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-white border border-outline text-on-surface-variant"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden sm:table-cell text-xs text-on-surface-variant">
                      {item.order ?? 0}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          item.status === "published"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td
                      className="px-5 py-3.5 text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditDrawer(item)}
                          aria-label={`Edit ${item.title}`}
                          title="Edit"
                          className="w-8 h-8 rounded-lg bg-outline/50 flex items-center justify-center text-on-surface-variant hover:bg-orange-700 hover:text-white transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={deletingId === item.id}
                          onClick={() => void handleDelete(item)}
                          aria-label={`Delete ${item.title}`}
                          title="Delete"
                          className="w-8 h-8 rounded-lg bg-outline/50 flex items-center justify-center text-on-surface-variant hover:bg-red-600 hover:text-white transition-colors disabled:opacity-50 cursor-pointer"
                        >
                          {deletingId === item.id ? (
                            <Loader2
                              className="w-3.5 h-3.5 animate-spin motion-reduce:animate-none"
                              aria-hidden="true"
                            />
                          ) : (
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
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

      {/* Create / Edit Slide-Over Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
        >
          <div
            className="bg-surface border-l border-outline w-full max-w-lg h-full overflow-y-auto shadow-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-outline pb-4 mb-5">
              <h2
                id="case-study-drawer-title"
                className="font-display text-xl font-bold text-on-surface"
              >
                {editingItem ? "Edit Case Study" : "New Case Study"}
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close form"
                className="p-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-outline/40 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {formError && (
              <div
                role="alert"
                className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="cs-title" className="block text-xs font-bold text-on-surface mb-1">
                  Title
                </label>
                <input
                  id="cs-title"
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    setForm((prev) => ({
                      ...prev,
                      title: nextTitle,
                      slug: slugTouched ? prev.slug : toSlug(nextTitle),
                    }));
                  }}
                  className="w-full rounded-lg border border-outline bg-white px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-orange-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cs-slug" className="block text-xs font-bold text-on-surface mb-1">
                    Slug
                  </label>
                  <input
                    id="cs-slug"
                    type="text"
                    required
                    value={form.slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setForm((prev) => ({ ...prev, slug: e.target.value }));
                    }}
                    className="w-full rounded-lg border border-outline bg-white px-3 py-2 text-sm font-mono text-on-surface focus:outline-none focus:border-orange-700"
                  />
                </div>
                <div>
                  <label htmlFor="cs-badge" className="block text-xs font-bold text-on-surface mb-1">
                    Badge
                  </label>
                  <input
                    id="cs-badge"
                    type="text"
                    required
                    placeholder="Concept Demo • B2B"
                    value={form.badge}
                    onChange={(e) => setForm((prev) => ({ ...prev, badge: e.target.value }))}
                    className="w-full rounded-lg border border-outline bg-white px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-orange-700"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cs-problem" className="block text-xs font-bold text-on-surface mb-1">
                  Problem
                </label>
                <textarea
                  id="cs-problem"
                  rows={2}
                  required
                  value={form.problem}
                  onChange={(e) => setForm((prev) => ({ ...prev, problem: e.target.value }))}
                  className="w-full rounded-lg border border-outline bg-white px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-orange-700"
                />
              </div>

              <div>
                <label htmlFor="cs-approach" className="block text-xs font-bold text-on-surface mb-1">
                  Approach
                </label>
                <textarea
                  id="cs-approach"
                  rows={2}
                  required
                  value={form.approach}
                  onChange={(e) => setForm((prev) => ({ ...prev, approach: e.target.value }))}
                  className="w-full rounded-lg border border-outline bg-white px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-orange-700"
                />
              </div>

              <div>
                <label htmlFor="cs-highlights" className="block text-xs font-bold text-on-surface mb-1">
                  Highlights (one per line)
                </label>
                <textarea
                  id="cs-highlights"
                  rows={3}
                  value={form.highlightsText}
                  onChange={(e) => setForm((prev) => ({ ...prev, highlightsText: e.target.value }))}
                  className="w-full rounded-lg border border-outline bg-white px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-orange-700"
                />
              </div>

              <div>
                <label htmlFor="cs-tags" className="block text-xs font-bold text-on-surface mb-1">
                  Tags (comma-separated)
                </label>
                <input
                  id="cs-tags"
                  type="text"
                  placeholder="B2B Catalog, Mobile-First, Local SEO"
                  value={form.tagsText}
                  onChange={(e) => setForm((prev) => ({ ...prev, tagsText: e.target.value }))}
                  className="w-full rounded-lg border border-outline bg-white px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-orange-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cs-image" className="block text-xs font-bold text-on-surface mb-1">
                    Image URL
                  </label>
                  <input
                    id="cs-image"
                    type="url"
                    placeholder="https://..."
                    value={form.image}
                    onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
                    className="w-full rounded-lg border border-outline bg-white px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-orange-700"
                  />
                </div>
                <div>
                  <label htmlFor="cs-cta" className="block text-xs font-bold text-on-surface mb-1">
                    CTA Link
                  </label>
                  <input
                    id="cs-cta"
                    type="text"
                    value={form.ctaHref}
                    onChange={(e) => setForm((prev) => ({ ...prev, ctaHref: e.target.value }))}
                    className="w-full rounded-lg border border-outline bg-white px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-orange-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 items-end">
                <div>
                  <label htmlFor="cs-status" className="block text-xs font-bold text-on-surface mb-1">
                    Status
                  </label>
                  <select
                    id="cs-status"
                    value={form.status}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        status: e.target.value as "draft" | "published",
                      }))
                    }
                    className="w-full rounded-lg border border-outline bg-white px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-orange-700"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="cs-order" className="block text-xs font-bold text-on-surface mb-1">
                    Order
                  </label>
                  <input
                    id="cs-order"
                    type="number"
                    min={0}
                    value={form.order}
                    onChange={(e) => setForm((prev) => ({ ...prev, order: e.target.value }))}
                    className="w-full rounded-lg border border-outline bg-white px-3 py-2 text-sm text-on-surface focus:outline-none focus:border-orange-700"
                  />
                </div>
                <label className="flex items-center gap-2 pb-2 text-sm font-semibold text-on-surface cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                    className="w-4 h-4 accent-orange-700 rounded"
                  />
                  <span>Featured</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-outline">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="px-4 py-2 rounded-lg border border-outline bg-white text-sm font-bold text-on-surface hover:bg-outline/30 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-700 text-sm font-bold text-white hover:bg-orange-800 disabled:opacity-60 cursor-pointer"
                >
                  {saving && (
                    <Loader2
                      className="w-4 h-4 animate-spin motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                  )}
                  <span>{saving ? "Saving…" : editingItem ? "Save Changes" : "Create Case Study"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
