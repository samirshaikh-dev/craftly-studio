"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Plus,
  MailOpen,
  Mail,
  FileText,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { getBlogPosts } from "@/lib/firebase/blog";
import { getLeads } from "@/lib/firebase/lead";
import type { LeadRecord } from "@/types/lead";

type MetricStatus = "loading" | "ready" | "error";

interface MetricState {
  status: MetricStatus;
  value: number;
}

const REQUEST_TIMEOUT_MS = 10000;

function withTimeout<T>(promise: Promise<T>, ms = REQUEST_TIMEOUT_MS): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Request timed out")), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

function getErrorDetail(err: unknown): string | undefined {
  if (!err) return undefined;
  if (typeof err === "object" && err !== null) {
    const code = "code" in err && typeof (err as { code: unknown }).code === "string"
      ? (err as { code: string }).code
      : undefined;
    const message = err instanceof Error ? err.message : undefined;
    const parts = [code, message].filter(Boolean);
    return parts.length > 0 ? parts.join(" · ") : undefined;
  }
  return undefined;
}

function parseLeadTimestampMs(raw: unknown): number | null {
  if (!raw) return null;
  if (typeof raw === "object" && raw !== null) {
    if ("toDate" in raw && typeof (raw as { toDate: unknown }).toDate === "function") {
      const ms = (raw as { toDate: () => Date }).toDate().getTime();
      return Number.isNaN(ms) ? null : ms;
    }
    if ("seconds" in raw && typeof (raw as { seconds: unknown }).seconds === "number") {
      return (raw as { seconds: number }).seconds * 1000;
    }
  } else if (typeof raw === "string" || typeof raw === "number") {
    const ms = new Date(raw).getTime();
    return Number.isNaN(ms) ? null : ms;
  }
  return null;
}

function formatLeadDate(raw: unknown): string {
  const ms = parseLeadTimestampMs(raw);
  if (ms === null) return "—";
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatWaitingTime(raw: unknown, nowMs: number | null): string | null {
  if (nowMs === null) return null;
  const ms = parseLeadTimestampMs(raw);
  if (ms === null) return null;
  const diffMs = nowMs - ms;
  if (diffMs < 0) return null;
  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return `${Math.max(1, mins)}m waiting`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h waiting`;
  return `${Math.floor(hours / 24)}d waiting`;
}

const STATUS_STYLES: Record<LeadRecord["status"], string> = {
  new: "bg-orange-100 text-orange-800 border-orange-200",
  contacted: "bg-blue-50 text-blue-700 border-blue-200",
  converted: "bg-emerald-50 text-emerald-800 border-emerald-200",
  archived: "bg-stone-100 text-stone-600 border-stone-200",
};

const STATUS_LABELS: Record<LeadRecord["status"], string> = {
  new: "New",
  contacted: "Contacted",
  converted: "Converted",
  archived: "Archived",
};

export default function AdminDashboardPage() {
  const [newLeads, setNewLeads] = useState<MetricState>({ status: "loading", value: 0 });
  const [inquiries, setInquiries] = useState<MetricState>({ status: "loading", value: 0 });
  const [blogCount, setBlogCount] = useState<MetricState>({ status: "loading", value: 0 });
  const [recentLeads, setRecentLeads] = useState<LeadRecord[]>([]);
  const [leadsStatus, setLeadsStatus] = useState<MetricStatus>("loading");
  const [leadsErrorDetail, setLeadsErrorDetail] = useState<string | undefined>(undefined);
  const [nowMs, setNowMs] = useState<number | null>(null);

  const loadLeads = useCallback(async () => {
    setNewLeads({ status: "loading", value: 0 });
    setInquiries({ status: "loading", value: 0 });
    setLeadsStatus("loading");
    setLeadsErrorDetail(undefined);
    try {
      const leads = await withTimeout(getLeads());
      setRecentLeads(leads.slice(0, 5));
      setInquiries({ status: "ready", value: leads.length });
      setNewLeads({
        status: "ready",
        value: leads.filter((l) => l.status === "new").length,
      });
      setNowMs(Date.now());
      setLeadsStatus("ready");
    } catch (err) {
      console.error("Failed to load inquiries:", err);
      setNewLeads({ status: "error", value: 0 });
      setInquiries({ status: "error", value: 0 });
      setLeadsErrorDetail(getErrorDetail(err));
      setLeadsStatus("error");
    }
  }, []);

  const loadBlogs = useCallback(async () => {
    setBlogCount({ status: "loading", value: 0 });
    try {
      const posts = await withTimeout(getBlogPosts());
      setBlogCount({ status: "ready", value: posts.length });
    } catch (err) {
      console.error("Failed to load blog posts:", err);
      setBlogCount({ status: "error", value: 0 });
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      await Promise.allSettled([
        withTimeout(getLeads()).then(
          (leads) => {
            if (cancelled) return;
            setRecentLeads(leads.slice(0, 5));
            setInquiries({ status: "ready", value: leads.length });
            setNewLeads({
              status: "ready",
              value: leads.filter((l) => l.status === "new").length,
            });
            setNowMs(Date.now());
            setLeadsErrorDetail(undefined);
            setLeadsStatus("ready");
          },
          (err) => {
            if (cancelled) return;
            console.error("Failed to load inquiries:", err);
            setNewLeads({ status: "error", value: 0 });
            setInquiries({ status: "error", value: 0 });
            setLeadsErrorDetail(getErrorDetail(err));
            setLeadsStatus("error");
          }
        ),
        withTimeout(getBlogPosts()).then(
          (posts) => {
            if (cancelled) return;
            setBlogCount({ status: "ready", value: posts.length });
          },
          (err) => {
            if (cancelled) return;
            console.error("Failed to load blog posts:", err);
            setBlogCount({ status: "error", value: 0 });
          }
        ),
      ]);
    };
    void init();
    return () => {
      cancelled = true;
    };
  }, []);

  const statCards = [
    {
      label: "New Leads",
      href: "/admin/inquiries",
      icon: MailOpen,
      metric: newLeads,
      retry: loadLeads,
      highlight: newLeads.status === "ready" && newLeads.value > 0,
      secondary: false,
    },
    {
      label: "Inquiries",
      href: "/admin/inquiries",
      icon: Mail,
      metric: inquiries,
      retry: loadLeads,
      highlight: false,
      secondary: true,
    },
    {
      label: "Blog Posts",
      href: "/admin/blog",
      icon: FileText,
      metric: blogCount,
      retry: loadBlogs,
      highlight: false,
      secondary: false,
    },
  ];

  return (
    <div className="space-y-5">
      {/* Header + primary quick action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
          Dashboard
        </h1>
        <Link
          href="/admin/blog/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-orange-700 px-3.5 py-2 text-sm font-bold text-white hover:bg-orange-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>New Blog Post</span>
        </Link>
      </div>

      {/* Compact stat cards: 2 per row on mobile, 3 per row on desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className={`group block bg-surface border rounded-xl p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 ${
                stat.highlight
                  ? "border-orange-700/50 hover:border-orange-700"
                  : "border-outline hover:border-outline-variant"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <p
                  className={`text-xs font-bold ${
                    stat.secondary
                      ? "text-on-surface-variant/80"
                      : "text-on-surface-variant"
                  }`}
                >
                  {stat.label}
                </p>
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    stat.highlight ? "text-orange-700" : "text-on-surface-variant"
                  }`}
                  aria-hidden="true"
                />
              </div>

              {stat.metric.status === "loading" && (
                <div
                  className="w-12 h-7 bg-outline/70 rounded animate-pulse motion-reduce:animate-none"
                  aria-label="Loading"
                />
              )}

              {stat.metric.status === "error" && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    stat.retry();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Couldn&apos;t load · Retry</span>
                </button>
              )}

              {stat.metric.status === "ready" && (
                <div className="flex items-baseline gap-2 flex-wrap">
                  <p
                    className={`font-display text-2xl font-bold leading-none ${
                      stat.secondary ? "text-on-surface/80" : "text-on-surface"
                    }`}
                  >
                    {stat.metric.value.toLocaleString()}
                  </p>
                  {stat.highlight && (
                    <span className="text-[11px] font-bold text-orange-800 bg-orange-100 px-2 py-0.5 rounded-full">
                      Action Needed
                    </span>
                  )}
                </div>
              )}
            </Link>
          );
        })}
      </div>

      {/* Recent inquiries */}
      <section
        aria-labelledby="recent-inquiries-heading"
        className="bg-surface border border-outline rounded-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b border-outline">
          <h2
            id="recent-inquiries-heading"
            className="font-display text-base sm:text-lg font-bold text-on-surface"
          >
            Recent inquiries
          </h2>
          <Link
            href="/admin/inquiries"
            className="inline-flex items-center gap-1 text-xs font-bold text-orange-700 hover:text-orange-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 rounded"
          >
            <span>View all</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {leadsStatus === "loading" && (
          <div
            className="divide-y divide-outline"
            role="status"
            aria-busy="true"
            aria-label="Loading recent inquiries"
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="px-4 sm:px-5 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-4"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="h-3.5 w-40 max-w-[60%] bg-outline/70 rounded animate-pulse motion-reduce:animate-none" />
                  <div className="h-3 w-28 max-w-[45%] bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="h-3 w-20 bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
                  <div className="h-5 w-16 bg-outline/60 rounded-full animate-pulse motion-reduce:animate-none" />
                </div>
              </div>
            ))}
          </div>
        )}

        {leadsStatus === "error" && (
          <div role="alert" className="px-4 sm:px-5 py-7 text-center space-y-2">
            <p className="text-sm font-bold text-on-surface">
              Couldn&apos;t load inquiries
            </p>
            <p className="text-xs text-on-surface-variant">
              The server couldn&apos;t return your inquiries.
            </p>
            {leadsErrorDetail && (
              <p className="text-[11px] font-mono text-on-surface-variant/80">
                {leadsErrorDetail}
              </p>
            )}
            <div className="pt-1">
              <button
                type="button"
                onClick={loadLeads}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-orange-700 text-white text-xs font-bold hover:bg-orange-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Try again</span>
              </button>
            </div>
          </div>
        )}

        {leadsStatus === "ready" && recentLeads.length === 0 && (
          <div className="px-4 sm:px-5 py-8 text-center">
            <p className="text-sm text-on-surface-variant">No inquiries yet</p>
          </div>
        )}

        {leadsStatus === "ready" && recentLeads.length > 0 && (
          <ul className="divide-y divide-outline">
            {recentLeads.map((lead) => {
              const waiting =
                lead.status === "new" ? formatWaitingTime(lead.createdAt, nowMs) : null;
              return (
                <li key={lead.id}>
                  <Link
                    href="/admin/inquiries"
                    className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-4 px-4 sm:px-5 py-3 hover:bg-bg-primary/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-700 ${
                      lead.status === "new" ? "bg-orange-50/40" : ""
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        {lead.status === "new" && (
                          <span
                            className="w-2 h-2 rounded-full bg-orange-700 shrink-0"
                            aria-label="Unread inquiry"
                          />
                        )}
                        <p
                          className={`text-sm ${
                            lead.status === "new" ? "font-extrabold" : "font-bold"
                          } text-on-surface truncate`}
                        >
                          {lead.name}
                        </p>
                      </div>
                      <p className="text-xs text-on-surface-variant truncate pl-4">
                        {lead.company || lead.email}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right">
                        <span className="text-xs text-on-surface-variant block">
                          {formatLeadDate(lead.createdAt)}
                        </span>
                        {waiting && (
                          <span className="text-[11px] font-semibold text-orange-700 block">
                            {waiting}
                          </span>
                        )}
                      </div>
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                          STATUS_STYLES[lead.status] ?? STATUS_STYLES.new
                        }`}
                      >
                        {STATUS_LABELS[lead.status] ?? lead.status}
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
