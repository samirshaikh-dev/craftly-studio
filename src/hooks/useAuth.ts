"use client";

import { useSyncExternalStore } from "react";

function subscribeAuth(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getAuthSnapshot(): boolean {
  return localStorage.getItem("craftly_admin_auth") === "true";
}

function getServerAuthSnapshot(): boolean {
  return false;
}

export function useAuth() {
  const isAdmin = useSyncExternalStore(
    subscribeAuth,
    getAuthSnapshot,
    getServerAuthSnapshot
  );

  const user = isAdmin
    ? { email: process.env.NEXT_PUBLIC_ADMIN_EMAIL || "Admin User" }
    : null;

  const signOut = async () => {
    localStorage.removeItem("craftly_admin_auth");
    window.location.href = "/admin/login";
  };

  return { user, loading: false, signOut };
}
