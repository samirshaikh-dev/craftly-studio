"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu } from "lucide-react";
import AdminSidebar from "@/components/layout/AdminSidebar";

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMobileMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMobileMenuOpen((prev) => !prev), []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <AdminSidebar mobileOpen={mobileMenuOpen} onClose={closeMenu} />
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        {/* Mobile-only navigation trigger */}
        <header className="md:hidden h-14 bg-surface border-b border-outline flex items-center gap-3 px-4 sticky top-0 z-10 shrink-0">
          <button
            type="button"
            onClick={toggleMenu}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="w-9 h-9 rounded-lg border border-outline flex items-center justify-center text-on-surface hover:bg-outline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
          <span className="font-display font-bold text-sm text-orange-700">
            Craftly Studio
          </span>
        </header>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </>
  );
}
