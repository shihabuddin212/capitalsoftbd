"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Lock, User, Loader2, ShieldCheck } from "lucide-react";

export function AdminLoginForm({ initialError = "" }: { initialError?: string }) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(initialError);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Authentication failed.");
      }
      router.replace("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#060e24] relative flex flex-col justify-center items-center px-4 py-12 overflow-hidden">
      <div className="dark-grid-pattern absolute inset-0 opacity-50 pointer-events-none" />
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#0066ee]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#ff5e00]/20 blur-3xl" />

      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Capital Soft BD Website
        </Link>

        <div className="rounded-3xl bg-white p-7 sm:p-9 shadow-[0_28px_70px_rgba(0,0,0,0.45)] border border-white/20">
          <div className="flex items-center justify-between gap-3 pb-6 border-b border-slate-100">
            <Image
              src="/images/capital-soft-bd-logo.png"
              alt="Capital Soft BD"
              width={165}
              height={48}
              className="h-9 w-auto object-contain"
              priority
            />
            <span className="inline-flex items-center gap-1 rounded-full bg-[#eef4ff] px-3 py-1 text-[11px] font-bold text-[#002884]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0062e6]" /> Admin Portal
            </span>
          </div>

          <div className="mt-6">
            <h1 className="text-2xl font-extrabold text-[#0b1528] tracking-tight">
              Sign In to Control Center
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Manage services, products, industries, case studies, insights, and client inquiries.
            </p>
          </div>

          <form
            action="/api/auth/login"
            method="post"
            onSubmit={handleSubmit}
            className="mt-6 space-y-4"
          >
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                User ID
              </label>
              <div className="relative">
                <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-username"
                  name="username"
                  type="text"
                  required
                  autoComplete="username"
                  placeholder="Enter User ID"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#f8faff] pl-10 pr-4 py-3 text-sm text-slate-900 focus:border-[#0062e6] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#f8faff] pl-10 pr-12 py-3 text-sm text-slate-900 focus:border-[#0062e6] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 cursor-pointer text-slate-500 hover:text-[#0062e6] p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(0,98,230,0.3)] hover:brightness-110 transition-all disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Authenticating...
                </>
              ) : (
                <span>Sign In to Dashboard</span>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
