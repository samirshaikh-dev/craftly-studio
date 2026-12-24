"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Mail,
  Briefcase,
  Layers,
  LogOut,
  X,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Blog", href: "/admin/blog", icon: FileText },
  { label: "Case Studies", href: "/admin/work", icon: Briefcase },
  { label: "Inquiries", href: "/admin/inquiries", icon: Mail },
];

interface AdminSidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

export default function AdminSidebar({
  mobileOpen = false,
  onClose,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  const sidebarContent = (isMobile: boolean) => (
    <div className="flex flex-col h-full bg-surface">
      <div className="h-16 px-5 border-b border-outline flex items-center justify-between shrink-0">
        <Link
          href="/"
          onClick={isMobile ? onClose : undefined}
          className="font-display font-bold text-lg tracking-tight text-orange-700 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 rounded"
        >
          <Layers className="w-5 h-5" aria-hidden="true" />
          Craftly Studio
        </Link>
        {isMobile && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-outline hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>
      <nav
        aria-label="Admin navigation"
        className="flex-1 p-3 space-y-1 overflow-y-auto"
      >
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (pathname.startsWith(item.href) && item.href !== "/admin");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={isMobile ? onClose : undefined}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 ${
                isActive
                  ? "bg-orange-700 text-white"
                  : "text-on-surface-variant hover:bg-outline hover:text-on-surface"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-outline space-y-2.5 shrink-0">
        <div className="px-2">
          <p className="text-xs font-bold text-on-surface truncate">
            {user?.email || "Admin User"}
          </p>
          <p className="text-[11px] text-on-surface-variant">Administrator</p>
        </div>
        <button
          type="button"
          onClick={signOut}
          aria-label="Sign out"
          title="Sign out"
          className="w-full flex items-center justify-center gap-2 rounded-lg border border-outline bg-bg-primary/60 px-3 py-2 text-sm font-semibold text-on-surface hover:bg-orange-700 hover:border-orange-700 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="w-60 border-r border-outline hidden md:flex flex-col h-full sticky top-0 shrink-0">
        {sidebarContent(false)}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation"
        >
          <div
            className="fixed inset-0 bg-black/40"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 w-64 max-w-[80vw] border-r border-outline shadow-2xl z-50">
            {sidebarContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
