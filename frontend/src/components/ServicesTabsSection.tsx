"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { SERVICES, ENGAGEMENT_MODELS, type ServiceItem } from "@/data/site-data";
import { DynamicIcon } from "./DynamicIcon";

export function ServicesTabsSection({
  services,
}: {
  services?: ServiceItem[];
}) {
  const [activeTab, setActiveTab] = useState<"services" | "engagement">("services");
  const serviceList = services && services.length > 0 ? services : SERVICES;

  return (
    <section className="py-16 sm:py-24 bg-[#f5f8ff] border-y border-[#e2eaf6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6effe] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#002884]">
              <Sparkles className="h-3.5 w-3.5 text-[#ff5e00]" /> Capabilities &amp; Delivery
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0b1528]">
              Software Engineering Built Around{" "}
              <span className="text-brand-gradient">Business Outcomes</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              Choose turnkey product delivery, AI modernization, or dedicated Node.js &amp; Next.js squads engineered for speed and clarity.
            </p>
          </div>

          {/* Interactive Toggle */}
          <div
            className="inline-flex p-1.5 rounded-2xl bg-white border border-[#dce6f7] shadow-sm self-start lg:self-auto"
            role="tablist"
            aria-label="Service View Mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "services"}
              onClick={() => setActiveTab("services")}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold transition-all min-h-[44px] ${
                activeTab === "services"
                  ? "bg-brand-gradient text-white shadow-md"
                  : "text-slate-600 hover:text-[#002884]"
              }`}
            >
              Core Services
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "engagement"}
              onClick={() => setActiveTab("engagement")}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold transition-all min-h-[44px] ${
                activeTab === "engagement"
                  ? "bg-brand-flame text-white shadow-md"
                  : "text-slate-600 hover:text-[#002884]"
              }`}
            >
              Engagement Models
            </button>
          </div>
        </div>

        {/* Services Grid */}
        {activeTab === "services" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceList.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative flex flex-col justify-between rounded-2xl bg-white p-7 border border-[#e2eaf6] shadow-[0_6px_24px_rgba(11,21,40,0.03)] hover:shadow-[0_18px_40px_rgba(0,40,132,0.1)] hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        service.accent === "blue"
                          ? "bg-[#eef4ff] text-[#0062e6] group-hover:bg-[#0062e6] group-hover:text-white"
                          : "bg-[#fff2e8] text-[#ff5e00] group-hover:bg-[#ff5e00] group-hover:text-white"
                      } transition-colors duration-300`}
                    >
                      <DynamicIcon name={service.iconName} className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0b1528] group-hover:text-[#002884] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {service.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#f5f8ff] border border-[#e2eaf6] px-2.5 py-0.5 text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0062e6] group-hover:text-[#ff5e00] transition-colors">
                    Explore Service <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* Engagement Models Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.id}
                className="flex flex-col justify-between rounded-2xl bg-white p-7 sm:p-8 border border-[#e2eaf6] shadow-[0_8px_28px_rgba(11,21,40,0.04)] hover:border-[#0062e6]/40 transition-all"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                        model.accent === "blue"
                          ? "bg-[#eef4ff] text-[#002884]"
                          : "bg-[#fff2e8] text-[#ff5e00]"
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" /> {model.timeline}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0b1528]">
                    {model.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#0062e6]">
                    {model.subtitle}
                  </p>
                  <p className="mt-3 text-sm text-slate-600">
                    <strong className="text-slate-800">Ideal for:</strong> {model.bestFor}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {model.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-[#ff5e00] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-100">
                  <Link
                    href={`/contact?model=${model.id}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#002884] hover:text-[#ff5e00] transition-colors"
                  >
                    Request This Engagement Model <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
