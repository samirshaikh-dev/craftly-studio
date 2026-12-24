"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import type { LeadRecord } from "@/types/lead";

type FilterStatus = "all" | "new" | "contacted" | "converted" | "archived";

interface FetchErrorInfo {
  message: string;
  detail?: string;
}

export default function AdminInquiriesPage() {
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [nowMs, setNowMs] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<FetchErrorInfo | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [adminNotes, setAdminNotes] = useState("");
  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const showNotification = useCallback((message: string, type: "success" | "error" = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  }, []);

  const parseTimestampMs = (timestamp: unknown): number | null => {
    if (!timestamp) return null;
    try {
      if (typeof timestamp === "object" && timestamp !== null) {
        if ("toDate" in timestamp && typeof (timestamp as { toDate: unknown }).toDate === "function") {
          const ms = (timestamp as { toDate: () => Date }).toDate().getTime();
          return Number.isNaN(ms) ? null : ms;
        }
        if ("seconds" in timestamp && typeof (timestamp as { seconds: unknown }).seconds === "number") {
          return (timestamp as { seconds: number }).seconds * 1000;
        }
      }
      const ms = (timestamp instanceof Date ? timestamp : new Date(timestamp as string | number)).getTime();
      return Number.isNaN(ms) ? null : ms;
    } catch {
      return null;
    }
  };

  const formatWaitingTime = (timestamp: unknown): string | null => {
    if (nowMs === null) return null;
    const ms = parseTimestampMs(timestamp);
    if (ms === null) return null;
    const diffMs = nowMs - ms;
    if (diffMs < 0) return null;
    const mins = Math.floor(diffMs / 60000);
    if (mins < 60) return `${Math.max(1, mins)}m waiting`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h waiting`;
    const days = Math.floor(hours / 24);
    return `${days}d waiting`;
  };

  const extractApiError = async (res: Response): Promise<FetchErrorInfo> => {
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
    return {
      message: "The server couldn't return your inquiries.",
      detail: parts.join(" · "),
    };
  };

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const res = await fetch("/api/admin/inquiries");
      if (!res.ok) {
        const info = await extractApiError(res);
        setFetchError(info);
        return;
      }
      const data = await res.json();
      setLeads(Array.isArray(data.leads) ? data.leads : []);
      setNowMs(Date.now());
    } catch (err) {
      console.error("Error fetching leads:", err);
      const detail = err instanceof Error ? err.message : "Request failed";
      setFetchError({
        message: "The server couldn't return your inquiries.",
        detail,
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const openLead = useCallback((lead: LeadRecord) => {
    setSelectedLead(lead);
    setAdminNotes(lead.notes || "");
  }, []);

  useEffect(() => {
    if (!selectedLead) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedLead(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedLead]);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/inquiries")
      .then(async (res) => {
        if (!res.ok) {
          const info = await extractApiError(res);
          if (active) setFetchError(info);
          return;
        }
        const data = await res.json();
        if (!active) return;
        setFetchError(null);
        setLeads(Array.isArray(data.leads) ? data.leads : []);
        setNowMs(Date.now());
      })
      .catch((err) => {
        console.error("Error fetching leads:", err);
        if (active) {
          const detail = err instanceof Error ? err.message : "Request failed";
          setFetchError({
            message: "The server couldn't return your inquiries.",
            detail,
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

  // Handle status update
  const handleStatusChange = async (id: string, newStatus: LeadRecord["status"]) => {
    setIsUpdating(true);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        throw new Error("Failed to update status");
      }

      setLeads((prev) =>
        prev.map((lead) => (lead.id === id ? { ...lead, status: newStatus } : lead))
      );

      if (selectedLead?.id === id) {
        setSelectedLead((prev) => (prev ? { ...prev, status: newStatus } : null));
      }

      showNotification(`Inquiry marked as ${newStatus}`);
    } catch (err) {
      console.error("Status update error:", err);
      showNotification("Failed to update status", "error");
    } finally {
      setIsUpdating(false);
    }
  };

  // Handle saving notes
  const handleSaveNotes = async () => {
    if (!selectedLead) return;
    setIsUpdating(true);
    try {
      const res = await fetch(`/api/admin/inquiries/${selectedLead.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: adminNotes }),
      });

      if (!res.ok) {
        throw new Error("Failed to save notes");
      }

      setLeads((prev) =>
        prev.map((lead) => (lead.id === selectedLead.id ? { ...lead, notes: adminNotes } : lead))
      );
      setSelectedLead((prev) => (prev ? { ...prev, notes: adminNotes } : null));

      showNotification("Internal notes saved successfully");
    } catch (err) {
      console.error("Notes save error:", err);
      showNotification("Failed to save notes", "error");
    } finally {
      setIsUpdating(false);
    }
  };

  // Handle delete inquiry
  const handleDeleteLead = async (id: string) => {
    if (!window.confirm("Are you sure you want to permanently delete this inquiry?")) return;

    setIsUpdating(true);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete inquiry");
      }

      setLeads((prev) => prev.filter((lead) => lead.id !== id));
      if (selectedLead?.id === id) {
        setSelectedLead(null);
      }
      showNotification("Inquiry deleted successfully");
    } catch (err) {
      console.error("Delete error:", err);
      showNotification("Failed to delete inquiry", "error");
    } finally {
      setIsUpdating(false);
    }
  };

  // Formatting date
  const formatDate = (timestamp: unknown): string => {
    if (!timestamp) return "—";
    try {
      if (typeof timestamp === "object" && timestamp !== null && "seconds" in timestamp) {
        const seconds = (timestamp as { seconds: number }).seconds;
        return new Date(seconds * 1000).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });
      }
      const d = timestamp instanceof Date ? timestamp : new Date(timestamp as string | number);
      return d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return "—";
    }
  };

  // Status counters
  const counts = useMemo(() => {
    return {
      all: leads.length,
      new: leads.filter((l) => l.status === "new").length,
      contacted: leads.filter((l) => l.status === "contacted").length,
      converted: leads.filter((l) => l.status === "converted").length,
      archived: leads.filter((l) => l.status === "archived").length,
    };
  }, [leads]);

  // Filtered, searched, and newest-first sorted leads
  const filteredLeads = useMemo(() => {
    const matches = leads.filter((lead) => {
      const matchesFilter = filter === "all" ? true : lead.status === filter;
      if (!matchesFilter) return false;

      if (!search.trim()) return true;
      const query = search.toLowerCase();
      return (
        lead.name?.toLowerCase().includes(query) ||
        lead.email?.toLowerCase().includes(query) ||
        lead.company?.toLowerCase().includes(query) ||
        lead.projectType?.toLowerCase().includes(query) ||
        lead.message?.toLowerCase().includes(query)
      );
    });
    return [...matches].sort(
      (a, b) => (parseTimestampMs(b.createdAt) ?? 0) - (parseTimestampMs(a.createdAt) ?? 0)
    );
  }, [leads, filter, search]);

  const controlsDisabled = loading || Boolean(fetchError);

  const statusBadgeStyle = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "contacted":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "converted":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "archived":
        return "bg-gray-100 text-gray-600 border-gray-200";
      default:
        return "bg-surface text-on-surface border-outline";
    }
  };

  const priorityBadgeStyle = (priority?: string) => {
    switch (priority) {
      case "Urgent / Critical":
        return "bg-red-50 text-red-700 border-red-200";
      case "High Priority":
        return "bg-orange-50 text-orange-700 border-orange-200";
      case "Medium Priority":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Low Priority":
        return "bg-slate-50 text-slate-600 border-slate-200";
      default:
        return "bg-surface text-on-surface-variant border-outline";
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {notification && (
        <div
          className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg border text-sm font-bold flex items-center gap-2 transition-all duration-300 ${
            notification.type === "success"
              ? "bg-emerald-50 text-emerald-800 border-emerald-300"
              : "bg-red-50 text-red-800 border-red-300"
          }`}
        >
          <span className="material-symbols-outlined text-lg">
            {notification.type === "success" ? "check_circle" : "error"}
          </span>
          <span>{notification.message}</span>
        </div>
      )}

      {/* Header & Refresh */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-on-surface">Client Inquiries</h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Manage contact form submissions, qualification statuses, and direct communications.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchLeads}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-outline hover:border-accent text-on-surface text-sm font-bold transition-colors cursor-pointer disabled:opacity-50"
          >
            <span className={`material-symbols-outlined text-base ${loading ? "animate-spin" : ""}`}>
              sync
            </span>
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Filter Chips & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface border border-outline rounded-2xl p-4">
        <div className="flex flex-wrap items-center gap-2">
          {(["all", "new", "contacted", "converted", "archived"] as const).map((f) => {
            const count = controlsDisabled ? "–" : counts[f];
            const isActive = filter === f;
            return (
              <button
                key={f}
                type="button"
                disabled={controlsDisabled}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 ${
                  isActive
                    ? "bg-orange-700 text-white shadow-sm"
                    : "bg-white border border-outline text-on-surface-variant hover:text-on-surface hover:border-orange-700/40"
                }`}
              >
                <span>{f.charAt(0).toUpperCase() + f.slice(1)}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                    isActive ? "bg-white/20 text-white" : "bg-surface text-on-surface-variant font-bold"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <span
            className="material-symbols-outlined absolute left-3 top-2.5 text-on-surface-variant text-lg"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={search}
            disabled={controlsDisabled}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search inquiries"
            aria-label="Search inquiries"
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-outline bg-white text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>
      </div>

      {/* Main Inquiries Table */}
      {loading ? (
        <div
          className="bg-surface border border-outline rounded-2xl overflow-hidden shadow-sm"
          role="status"
          aria-busy="true"
          aria-label="Loading inquiries"
        >
          <div className="border-b border-outline bg-white/50 px-6 py-4 flex items-center justify-between gap-4">
            <div className="h-3.5 w-32 bg-outline/70 rounded animate-pulse motion-reduce:animate-none" />
            <div className="h-3.5 w-24 bg-outline/50 rounded animate-pulse motion-reduce:animate-none hidden md:block" />
            <div className="h-3.5 w-28 bg-outline/50 rounded animate-pulse motion-reduce:animate-none hidden lg:block" />
            <div className="h-3.5 w-16 bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
          </div>
          <div className="divide-y divide-outline">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="px-6 py-4 flex items-center justify-between gap-4">
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="h-4 w-44 max-w-[60%] bg-outline/70 rounded animate-pulse motion-reduce:animate-none" />
                  <div className="h-3 w-52 max-w-[75%] bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
                </div>
                <div className="h-6 w-24 bg-outline/60 rounded-lg animate-pulse motion-reduce:animate-none shrink-0" />
                <div className="h-7 w-16 bg-outline/50 rounded-lg animate-pulse motion-reduce:animate-none shrink-0" />
              </div>
            ))}
          </div>
          <span className="sr-only">Loading inquiries…</span>
        </div>
      ) : fetchError ? (
        <div
          role="alert"
          className="bg-surface border border-outline rounded-2xl px-6 py-8 text-center space-y-2.5"
        >
          <span className="material-symbols-outlined text-4xl text-red-600" aria-hidden="true">
            cloud_off
          </span>
          <h3 className="font-display text-lg font-bold text-on-surface">
            Couldn&apos;t load inquiries
          </h3>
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
              onClick={fetchLeads}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-700 text-white text-sm font-bold hover:bg-orange-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                refresh
              </span>
              <span>Try again</span>
            </button>
          </div>
        </div>
      ) : filteredLeads.length === 0 ? (
        <div className="bg-surface border border-outline rounded-2xl p-12 sm:p-16 text-center space-y-3">
          <span className="material-symbols-outlined text-5xl text-outline-variant" aria-hidden="true">
            inbox
          </span>
          <h3 className="font-display text-xl font-bold text-on-surface">
            {search.trim()
              ? "No matching inquiries"
              : filter !== "all"
              ? `No ${filter} inquiries yet`
              : "No inquiries yet"}
          </h3>
          <p className="text-on-surface-variant text-sm max-w-md mx-auto">
            {search.trim()
              ? `We couldn't find any inquiries matching "${search.trim()}". Try a different name, email, or keyword.`
              : filter !== "all"
              ? `There are currently no inquiries marked as "${filter}". Switch back to All to view every submission.`
              : "When visitors submit the contact form on your website, their inquiries will show up right here."}
          </p>
          <div className="pt-2">
            {search.trim() ? (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-outline bg-white text-on-surface text-sm font-bold hover:border-orange-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 cursor-pointer"
              >
                Clear search
              </button>
            ) : filter !== "all" ? (
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-outline bg-white text-on-surface text-sm font-bold hover:border-orange-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 cursor-pointer"
              >
                Show all inquiries
              </button>
            ) : (
              <button
                type="button"
                onClick={fetchLeads}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-outline bg-white text-on-surface text-sm font-bold hover:border-orange-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  sync
                </span>
                Refresh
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
                  <th className="px-5 py-3">Name / Company</th>
                  <th className="px-5 py-3 hidden md:table-cell">Message Preview</th>
                  <th className="px-5 py-3 hidden sm:table-cell">Received</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline text-sm">
                {filteredLeads.map((lead) => {
                  const waiting = lead.status === "new" ? formatWaitingTime(lead.createdAt) : null;
                  return (
                    <tr
                      key={lead.id}
                      className={`hover:bg-white/80 transition-colors cursor-pointer ${
                        lead.status === "new" ? "bg-orange-50/40" : ""
                      }`}
                      onClick={() => openLead(lead)}
                    >
                      {/* Name / Company */}
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          {lead.status === "new" && (
                            <span
                              className="w-2 h-2 rounded-full bg-orange-700 shrink-0"
                              aria-label="Unread inquiry"
                            />
                          )}
                          <span className={`${lead.status === "new" ? "font-extrabold" : "font-semibold"} text-on-surface`}>
                            {lead.name}
                          </span>
                        </div>
                        <div className="text-xs text-on-surface-variant mt-0.5 pl-4">
                          {lead.company ? (
                            <span className="font-medium text-on-surface">{lead.company}</span>
                          ) : (
                            <span>{lead.email}</span>
                          )}
                        </div>
                      </td>

                      {/* Message Preview */}
                      <td className="px-5 py-3 hidden md:table-cell">
                        <p className="text-xs text-on-surface-variant line-clamp-1 max-w-[340px]">
                          {lead.message}
                        </p>
                      </td>

                      {/* Received */}
                      <td className="px-5 py-3 hidden sm:table-cell whitespace-nowrap text-xs text-on-surface-variant">
                        <div>{formatDate(lead.createdAt)}</div>
                        {waiting && (
                          <div className="text-[11px] font-semibold text-orange-700 mt-0.5">
                            {waiting}
                          </div>
                        )}
                      </td>

                      {/* Status */}
                      <td
                        className="px-5 py-3 whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            handleStatusChange(lead.id, e.target.value as LeadRecord["status"])
                          }
                          disabled={isUpdating}
                          aria-label={`Status for ${lead.name}`}
                          className={`text-xs font-bold px-2.5 py-1 rounded-lg border focus:outline-none cursor-pointer ${statusBadgeStyle(
                            lead.status
                          )}`}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="converted">Converted</option>
                          <option value="archived">Archived</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail Side Panel */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]"
          onClick={() => setSelectedLead(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-detail-title"
        >
          <div
            className="bg-surface border-l border-outline w-full max-w-lg h-full overflow-y-auto shadow-2xl p-6 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Panel Header */}
            <div className="flex items-start justify-between border-b border-outline pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2
                    id="inquiry-detail-title"
                    className="font-display text-xl font-extrabold text-on-surface"
                  >
                    {selectedLead.name}
                  </h2>
                  {selectedLead.priorityLevel && (
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${priorityBadgeStyle(
                        selectedLead.priorityLevel
                      )}`}
                    >
                      {selectedLead.priorityLevel}
                    </span>
                  )}
                </div>
                <p className="text-sm text-on-surface-variant">
                  {selectedLead.company ? `${selectedLead.company} • ` : ""}
                  Submitted on {formatDate(selectedLead.createdAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                aria-label="Close inquiry details"
                className="p-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-outline/40 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">close</span>
              </button>
            </div>

            {/* Direct Communication Quick Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${selectedLead.email}?subject=Regarding your inquiry with Craftly Studio`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-700 text-white font-bold text-xs hover:bg-orange-800 transition-colors shadow-sm"
              >
                <span className="material-symbols-outlined text-sm" aria-hidden="true">mail</span>
                <span>Reply by Email</span>
              </a>

              {selectedLead.phone && (
                <>
                  <a
                    href={`https://wa.me/${selectedLead.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                      `Hello ${selectedLead.name}, thank you for contacting Craftly Studio regarding your project.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-all shadow-sm"
                  >
                    <span className="material-symbols-outlined text-sm">chat</span>
                    <span>Chat on WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${selectedLead.phone}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-outline text-on-surface font-bold text-xs hover:border-accent transition-all"
                  >
                    <span className="material-symbols-outlined text-sm">call</span>
                    <span>Call Phone</span>
                  </a>
                </>
              )}
            </div>

            {/* Project Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-white border border-outline rounded-2xl p-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block mb-1">
                  Project Type
                </span>
                <span className="text-sm font-semibold text-accent">
                  {selectedLead.projectType || "General Inquiry"}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block mb-1">
                  Budget
                </span>
                <span className="text-sm font-semibold text-on-surface">
                  {selectedLead.budgetRange || "Not specified"}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block mb-1">
                  Timeline
                </span>
                <span className="text-sm font-semibold text-on-surface">
                  {selectedLead.timeline || "Not specified"}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block mb-1">
                  Status
                </span>
                <select
                  value={selectedLead.status}
                  onChange={(e) =>
                    handleStatusChange(selectedLead.id, e.target.value as LeadRecord["status"])
                  }
                  className={`text-xs font-bold px-2 py-1 rounded-md border focus:outline-none ${statusBadgeStyle(
                    selectedLead.status
                  )}`}
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="converted">Converted</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block mb-1">
                  Source
                </span>
                <span className="text-xs font-mono text-on-surface-variant">
                  {selectedLead.source || "contact_form"}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block mb-1">
                  Document ID
                </span>
                <span className="text-xs font-mono text-on-surface-variant truncate block" title={selectedLead.id}>
                  {selectedLead.id}
                </span>
              </div>
            </div>

            {/* Client Message */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block mb-2">
                Inquiry Message
              </span>
              <div className="bg-white border border-outline rounded-2xl p-4 text-on-surface text-sm leading-relaxed whitespace-pre-wrap">
                {selectedLead.message}
              </div>
            </div>

            {/* Internal Notes */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  Internal Team Notes
                </span>
                <span className="text-xs text-on-surface-variant">Private to admins</span>
              </div>
              <textarea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Record call updates, qualification notes, or proposal progress..."
                rows={3}
                className="w-full p-3 rounded-xl border border-outline bg-white text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-accent"
              />
              <div className="flex justify-end">
                <button
                  onClick={handleSaveNotes}
                  disabled={isUpdating}
                  className="px-4 py-2 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent/90 transition-all disabled:opacity-50 cursor-pointer"
                >
                  Save Notes
                </button>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-outline">
              <button
                onClick={() => handleDeleteLead(selectedLead.id)}
                className="text-xs font-bold text-red-600 hover:text-red-700 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">delete</span>
                <span>Delete Inquiry</span>
              </button>
              <button
                onClick={() => setSelectedLead(null)}
                className="px-5 py-2 rounded-xl bg-surface border border-outline font-bold text-xs text-on-surface hover:bg-white transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
