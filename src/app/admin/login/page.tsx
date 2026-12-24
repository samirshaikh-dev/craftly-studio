"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";

const GENERIC_LOGIN_ERROR = "Email or password is incorrect";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setError("");
    setLoading(true);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (
      email === process.env.NEXT_PUBLIC_ADMIN_EMAIL &&
      password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD
    ) {
      localStorage.setItem("craftly_admin_auth", "true");
      router.push("/admin");
      return;
    }

    setError(GENERIC_LOGIN_ERROR);
    setLoading(false);
  };

  return (
    <main className="flex flex-1 min-h-dvh w-full items-center justify-center bg-bg-primary p-4 sm:p-6">
      <div className="w-full max-w-md bg-surface border border-outline rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="text-center mb-6">
  
          <h1 className="font-display text-2xl font-bold text-on-surface">
            Admin Login
          </h1>
    
        </div>

        {error && (
          <div
            role="alert"
            aria-live="assertive"
            className="bg-red-50 text-red-700 p-3.5 rounded-lg text-sm mb-5 border border-red-200"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-sm font-bold text-on-surface mb-1.5"
            >
              Email
            </label>
            <input
              id="admin-email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              className="w-full bg-white border border-outline rounded-lg px-4 py-3 text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-orange-700 focus-visible:ring-2 focus-visible:ring-orange-700/30"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-bold text-on-surface mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="w-full bg-white border border-outline rounded-lg pl-4 pr-12 py-3 text-on-surface focus:outline-none focus:border-orange-700 focus-visible:ring-2 focus-visible:ring-orange-700/30"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-700 rounded-r-lg cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            aria-busy={loading}
            className="w-full flex items-center justify-center gap-2 bg-orange-700 text-white font-bold py-3 rounded-lg hover:bg-orange-800 transition-colors shadow-lg shadow-orange-700/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading && (
              <Loader2
                className="w-4 h-4 animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
            )}
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </main>
  );
}
