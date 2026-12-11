"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { TECH_CATEGORIES } from "@/data/site-data";

export function TechStackSection() {
  const [selectedId, setSelectedId] = useState(TECH_CATEGORIES[0].id);
  const current = TECH_CATEGORIES.find((c) => c.id === selectedId) ?? TECH_CATEGORIES[0];

  return (
    <section className="py-16 sm:py-24 bg-[#060e24] text-white relative overflow-hidden">
      <div className="dark-grid-pattern absolute inset-0 opacity-60 pointer-events-none" />
      <div className="pointer-events-none absolute -top-28 left-1/3 h-80 w-80 rounded-full bg-[#0066ee]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-1/4 h-72 w-72 rounded-full bg-[#ff5e00]/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00a6ff]">
              <Layers className="h-3.5 w-3.5 text-[#ffa800]" /> Technology Stack
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Modern, Battle-Tested{" "}
              <span className="text-flame-gradient">Engineering Foundations</span>
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              We build on open, high-velocity ecosystems—from SEO-ready Next.js frontends to clustered Node.js APIs and private VPS or Kubernetes deployments.
            </p>
          </div>
          <Link
            href="/technologies"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#ffa800] hover:text-white transition-colors self-start lg:self-auto"
          >
            Full Technology Matrix <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Category Pills — Horizontal scroll safe on mobile */}
        <div className="flex gap-2.5 overflow-x-auto pb-3 mb-8">
          {TECH_CATEGORIES.map((cat) => {
            const active = cat.id === current.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(cat.id)}
                className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold transition-all min-h-[44px] border ${
                  active
                    ? "bg-brand-gradient text-white border-[#00a6ff]/50 shadow-lg"
                    : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Active Category Grid */}
        <div className="rounded-3xl border border-white/10 bg-[#0c193a]/85 backdrop-blur-sm p-6 sm:p-8">
          <p className="text-sm sm:text-base text-slate-300 mb-6">
            {current.description}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {current.items.map((item) => (
              <div
                key={item.name}
                className="flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 hover:border-[#00a6ff]/50 hover:bg-white/[0.08] transition-all"
              >
                <div>
                  <h3 className="text-base font-bold text-white">{item.name}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-300">{item.role}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    item.tier === "AI-Ready"
                      ? "bg-[#ff5e00]/20 text-[#ffa800] border border-[#ff5e00]/40"
                      : item.tier === "Enterprise"
                      ? "bg-[#00a6ff]/15 text-[#70d1ff] border border-[#00a6ff]/30"
                      : "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30"
                  }`}
                >
                  {item.tier}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
