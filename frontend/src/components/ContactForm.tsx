"use client";

import React, { useState } from "react";
import { CheckCircle2, Send, Loader2, ShieldCheck } from "lucide-react";
import { SERVICES, ENGAGEMENT_MODELS, type ServiceItem } from "@/data/site-data";

export function ContactForm({
  defaultModel = "",
  services,
}: {
  defaultModel?: string;
  services?: ServiceItem[];
}) {
  const serviceOptions = services && services.length > 0 ? services : SERVICES;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: serviceOptions[0].slug,
    engagement: defaultModel || ENGAGEMENT_MODELS[0].id,
    budget: "$5,000 – $15,000",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [referenceId, setReferenceId] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Submission failed");
      }
      setStatus("success");
      setFeedback(data.message);
      setReferenceId(data.referenceId || "");
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 sm:p-10 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="text-2xl font-extrabold text-[#0b1528]">
          Project Inquiry Received!
        </h3>
        <p className="text-slate-700 max-w-md mx-auto leading-relaxed">
          {feedback}
        </p>
        {referenceId && (
          <p className="inline-block rounded-lg bg-white border border-emerald-200 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-800">
            Reference ID: {referenceId}
          </p>
        )}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setFormData((prev) => ({ ...prev, message: "" }));
            }}
            className="text-sm font-bold text-[#0062e6] hover:text-[#ff5e00]"
          >
            Submit another inquiry →
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white border border-[#e2eaf6] p-6 sm:p-9 shadow-[0_14px_40px_rgba(0,40,132,0.06)] space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-bold text-slate-800 mb-1.5">
            Full Name <span className="text-[#ff2400]">*</span>
          </label>
          <input
            id="name"
            type="text"
            required
            placeholder="e.g., Arifur Rahman"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-[#f9fbff] px-4 py-3 text-sm text-slate-900 focus:border-[#0062e6] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-bold text-slate-800 mb-1.5">
            Work Email <span className="text-[#ff2400]">*</span>
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="name@company.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-[#f9fbff] px-4 py-3 text-sm text-slate-900 focus:border-[#0062e6] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="company" className="block text-sm font-bold text-slate-800 mb-1.5">
            Company / Organization
          </label>
          <input
            id="company"
            type="text"
            placeholder="Your Company Name"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-[#f9fbff] px-4 py-3 text-sm text-slate-900 focus:border-[#0062e6] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-bold text-slate-800 mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+880 1XXX-XXXXXX"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-[#f9fbff] px-4 py-3 text-sm text-slate-900 focus:border-[#0062e6] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="service" className="block text-sm font-bold text-slate-800 mb-1.5">
            Primary Service Needed
          </label>
          <select
            id="service"
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-[#f9fbff] px-4 py-3 text-sm text-slate-900 focus:border-[#0062e6] focus:bg-white focus:outline-none"
          >
            {serviceOptions.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="engagement" className="block text-sm font-bold text-slate-800 mb-1.5">
            Engagement Model
          </label>
          <select
            id="engagement"
            value={formData.engagement}
            onChange={(e) => setFormData({ ...formData, engagement: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-[#f9fbff] px-4 py-3 text-sm text-slate-900 focus:border-[#0062e6] focus:bg-white focus:outline-none"
          >
            {ENGAGEMENT_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="budget" className="block text-sm font-bold text-slate-800 mb-1.5">
          Estimated Project Budget
        </label>
        <select
          id="budget"
          value={formData.budget}
          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
          className="w-full rounded-xl border border-slate-200 bg-[#f9fbff] px-4 py-3 text-sm text-slate-900 focus:border-[#0062e6] focus:bg-white focus:outline-none"
        >
          <option value="Under $5,000">Under $5,000 (MVP / Frontend Launch)</option>
          <option value="$5,000 – $15,000">$5,000 – $15,000 (Full-Stack Platform)</option>
          <option value="$15,000 – $40,000">$15,000 – $40,000 (Enterprise / Dedicated Pod)</option>
          <option value="$40,000+">$40,000+ (Multi-Quarter Transformation)</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-bold text-slate-800 mb-1.5">
          Project Brief &amp; Goals <span className="text-[#ff2400]">*</span>
        </label>
        <textarea
          id="message"
          rows={4}
          required
          placeholder="Tell us about your target product, timeline, or Node.js / frontend requirements..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full rounded-xl border border-slate-200 bg-[#f9fbff] px-4 py-3 text-sm text-slate-900 focus:border-[#0062e6] focus:bg-white focus:outline-none resize-y"
        />
      </div>

      {status === "error" && (
        <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 font-medium">
          {feedback}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
          <ShieldCheck className="h-4 w-4 text-[#0062e6]" />
          NDA-ready upon request. Response within 24 hours.
        </p>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(0,98,230,0.28)] hover:brightness-110 transition-all disabled:opacity-60 min-h-[44px]"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" /> Send Project Request
            </>
          )}
        </button>
      </div>
    </form>
  );
}
