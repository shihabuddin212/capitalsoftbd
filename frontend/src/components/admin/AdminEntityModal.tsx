"use client";

import React, { useState } from "react";
import { X, Loader2, Save, Trash2 } from "lucide-react";
import type {
  DbServiceItem,
  DbSpecializedServiceItem,
  DbIndustryItem,
  DbProductItem,
  DbCaseStudyItem,
  DbInsightPost,
  DbTestimonialItem,
  InquiryRecord,
} from "@/lib/content-service";

export type AdminModalKind =
  | { type: "service"; item?: DbServiceItem }
  | { type: "specialized"; item?: DbSpecializedServiceItem }
  | { type: "product"; item?: DbProductItem }
  | { type: "industry"; item?: DbIndustryItem }
  | { type: "caseStudy"; item?: DbCaseStudyItem }
  | { type: "insight"; item?: DbInsightPost }
  | { type: "testimonial"; item?: DbTestimonialItem }
  | { type: "inquiry"; item: InquiryRecord };

interface AdminEntityModalProps {
  modal: AdminModalKind;
  onClose: () => void;
  onSaved: (message: string) => void;
  onError: (message: string) => void;
}

const SERVICE_ICONS = [
  "Code2",
  "Smartphone",
  "BrainCircuit",
  "CloudCog",
  "Building2",
  "ShieldCheck",
  "Users",
  "Layers",
];

const INDUSTRY_ICONS = [
  "Landmark",
  "HeartPulse",
  "ShoppingBag",
  "Truck",
  "GraduationCap",
  "Cpu",
  "ShieldCheck",
  "Globe2",
  "Building2",
  "Code2",
  "Users",
];

function slugifyLocal(v: string): string {
  return v
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function linesToList(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function commaToList(text: string): string[] {
  return text
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function AdminEntityModal({
  modal,
  onClose,
  onSaved,
  onError,
}: AdminEntityModalProps) {
  const [saving, setSaving] = useState(false);

  // Service state
  const svc = modal.type === "service" ? modal.item : undefined;
  const [svcTitle, setSvcTitle] = useState(svc?.title ?? "");
  const [svcShortTitle, setSvcShortTitle] = useState(svc?.shortTitle ?? "");
  const [svcSlug, setSvcSlug] = useState(svc?.slug ?? "");
  const [svcCategory, setSvcCategory] = useState(svc?.category ?? "Engineering");
  const [svcAccent, setSvcAccent] = useState<"blue" | "orange">(svc?.accent ?? "blue");
  const [svcIcon, setSvcIcon] = useState<string>(svc?.iconName ?? "Code2");
  const [svcSummary, setSvcSummary] = useState(svc?.summary ?? "");
  const [svcHeroPitch, setSvcHeroPitch] = useState(svc?.heroPitch ?? "");
  const [svcDeliverables, setSvcDeliverables] = useState(
    (svc?.deliverables ?? []).join("\n")
  );
  const [svcTech, setSvcTech] = useState((svc?.technologies ?? []).join(", "));
  const [svcOutcomes, setSvcOutcomes] = useState(
    (svc?.outcomes ?? []).map((o) => `${o.label} | ${o.value}`).join("\n")
  );
  const [svcFaqs, setSvcFaqs] = useState(
    (svc?.faqs ?? []).map((f) => `${f.q} | ${f.a}`).join("\n")
  );
  const [svcSort, setSvcSort] = useState(String(svc?.sortOrder ?? 10));
  const [svcPublished, setSvcPublished] = useState(svc?.isPublished ?? true);

  // Specialized Service state
  const spec = modal.type === "specialized" ? modal.item : undefined;
  const [specName, setSpecName] = useState(spec?.name ?? "");
  const [specSlug, setSpecSlug] = useState(spec?.id ?? "");
  const [specCategory, setSpecCategory] = useState<"Top Services" | "Enterprise Focused">(
    spec?.category ?? "Top Services"
  );
  const [specSummary, setSpecSummary] = useState(spec?.summary ?? "");
  const [specHref, setSpecHref] = useState(spec?.href ?? "/services");
  const [specSort, setSpecSort] = useState(String(spec?.sortOrder ?? 15));

  // Product state
  const prod = modal.type === "product" ? modal.item : undefined;
  const [prodName, setProdName] = useState(prod?.name ?? "");
  const [prodSlug, setProdSlug] = useState(prod?.id ?? "");
  const [prodCategory, setProdCategory] = useState(prod?.category ?? "Fintech");
  const [prodTagline, setProdTagline] = useState(prod?.tagline ?? "");
  const [prodDesc, setProdDesc] = useState(prod?.description ?? "");
  const [prodHighlights, setProdHighlights] = useState(
    (prod?.highlights ?? []).join("\n")
  );
  const [prodAccent, setProdAccent] = useState<"blue" | "orange">(prod?.accent ?? "blue");
  const [prodSort, setProdSort] = useState(String(prod?.sortOrder ?? 10));

  // Industry state
  const ind = modal.type === "industry" ? modal.item : undefined;
  const [indName, setIndName] = useState(ind?.name ?? "");
  const [indSlug, setIndSlug] = useState(ind?.id ?? "");
  const [indTagline, setIndTagline] = useState(ind?.tagline ?? "");
  const [indMetric, setIndMetric] = useState(ind?.impactMetric ?? "");
  const [indDesc, setIndDesc] = useState(ind?.description ?? "");
  const [indSolutions, setIndSolutions] = useState((ind?.solutions ?? []).join("\n"));
  const [indIcon, setIndIcon] = useState<string>(ind?.iconName ?? "Building2");
  const [indFeatured, setIndFeatured] = useState(ind?.isFeatured ?? true);
  const [indSort, setIndSort] = useState(String(ind?.sortOrder ?? 10));

  // Case Study state
  const cs = modal.type === "caseStudy" ? modal.item : undefined;
  const [csTitle, setCsTitle] = useState(cs?.title ?? "");
  const [csSlug, setCsSlug] = useState(cs?.slug ?? "");
  const [csIndustry, setCsIndustry] = useState(cs?.industry ?? "");
  const [csRegion, setCsRegion] = useState(cs?.clientRegion ?? "");
  const [csDuration, setCsDuration] = useState(cs?.duration ?? "");
  const [csSummary, setCsSummary] = useState(cs?.summary ?? "");
  const [csChallenge, setCsChallenge] = useState(cs?.challenge ?? "");
  const [csSolution, setCsSolution] = useState(cs?.solution ?? "");
  const [csResults, setCsResults] = useState(
    (cs?.results ?? []).map((r) => `${r.metric} | ${r.label}`).join("\n")
  );
  const [csStack, setCsStack] = useState((cs?.stack ?? []).join(", "));
  const [csAccent, setCsAccent] = useState<"blue" | "orange">(cs?.accent ?? "blue");
  const [csSort, setCsSort] = useState(String(cs?.sortOrder ?? 10));

  // Insight state
  const ins = modal.type === "insight" ? modal.item : undefined;
  const [insTitle, setInsTitle] = useState(ins?.title ?? "");
  const [insSlug, setInsSlug] = useState(ins?.slug ?? "");
  const [insCategory, setInsCategory] = useState(ins?.category ?? "Web Architecture");
  const [insReadTime, setInsReadTime] = useState(ins?.readTime ?? "5 min read");
  const [insDate, setInsDate] = useState(
    ins?.publishedAt ?? new Date().toISOString().slice(0, 10)
  );
  const [insAuthor, setInsAuthor] = useState(
    ins?.author ?? "Capital Soft BD Engineering"
  );
  const [insAuthorRole, setInsAuthorRole] = useState(
    ins?.authorRole ?? "Architecture Team"
  );
  const [insExcerpt, setInsExcerpt] = useState(ins?.excerpt ?? "");
  const [insContent, setInsContent] = useState((ins?.content ?? []).join("\n\n"));
  const [insStatus, setInsStatus] = useState<"published" | "draft">(
    ins?.status ?? "published"
  );

  // Testimonial state
  const test = modal.type === "testimonial" ? modal.item : undefined;
  const [tAuthor, setTAuthor] = useState(test?.author ?? "");
  const [tRole, setTRole] = useState(test?.role ?? "");
  const [tCompany, setTCompany] = useState(test?.company ?? "");
  const [tRegion, setTRegion] = useState(test?.region ?? "");
  const [tRating, setTRating] = useState(String(test?.rating ?? 5));
  const [tProjectType, setTProjectType] = useState(test?.projectType ?? "");
  const [tQuote, setTQuote] = useState(test?.quote ?? "");
  const [tSort, setTSort] = useState(String(test?.sortOrder ?? 10));

  // Inquiry state
  const inq = modal.type === "inquiry" ? modal.item : undefined;
  const [inqStatus, setInqStatus] = useState<InquiryRecord["status"]>(
    inq?.status ?? "new"
  );
  const [inqNotes, setInqNotes] = useState(inq?.adminNotes ?? "");

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      let url = "";
      let method: "POST" | "PUT" | "PATCH" = "POST";
      let payload: Record<string, unknown> = {};

      if (modal.type === "service") {
        const isEdit = Boolean(svc?.dbId);
        url = isEdit ? `/api/admin/services/${svc!.dbId}` : "/api/admin/services";
        method = isEdit ? "PUT" : "POST";
        payload = {
          title: svcTitle,
          shortTitle: svcShortTitle || svcTitle,
          slug: svcSlug || slugifyLocal(svcTitle),
          category: svcCategory,
          accent: svcAccent,
          iconName: svcIcon,
          summary: svcSummary,
          heroPitch: svcHeroPitch || svcSummary,
          deliverables: linesToList(svcDeliverables),
          technologies: commaToList(svcTech),
          outcomes: linesToList(svcOutcomes).map((line) => {
            const [label, value] = line.split("|").map((p) => p.trim());
            return { label: label || "Outcome", value: value || "-" };
          }),
          faqs: linesToList(svcFaqs).map((line) => {
            const [q, a] = line.split("|").map((p) => p.trim());
            return { q: q || "Question", a: a || "Answer" };
          }),
          sortOrder: Number(svcSort) || 10,
          isPublished: svcPublished,
        };
      } else if (modal.type === "specialized") {
        const isEdit = Boolean(spec?.dbId);
        url = isEdit
          ? `/api/admin/specialized-services/${spec!.dbId}`
          : "/api/admin/specialized-services";
        method = isEdit ? "PUT" : "POST";
        payload = {
          name: specName,
          slug: specSlug || slugifyLocal(specName),
          category: specCategory,
          summary: specSummary,
          href: specHref,
          sortOrder: Number(specSort) || 15,
        };
      } else if (modal.type === "product") {
        const isEdit = Boolean(prod?.dbId);
        url = isEdit ? `/api/admin/products/${prod!.dbId}` : "/api/admin/products";
        method = isEdit ? "PUT" : "POST";
        payload = {
          name: prodName,
          slug: prodSlug || slugifyLocal(prodName),
          category: prodCategory,
          tagline: prodTagline,
          description: prodDesc,
          highlights: linesToList(prodHighlights),
          accent: prodAccent,
          sortOrder: Number(prodSort) || 10,
        };
      } else if (modal.type === "industry") {
        const isEdit = Boolean(ind?.dbId);
        url = isEdit ? `/api/admin/industries/${ind!.dbId}` : "/api/admin/industries";
        method = isEdit ? "PUT" : "POST";
        payload = {
          name: indName,
          slug: indSlug || slugifyLocal(indName),
          tagline: indTagline,
          impactMetric: indMetric,
          description: indDesc,
          solutions: linesToList(indSolutions),
          iconName: indIcon,
          isFeatured: indFeatured,
          sortOrder: Number(indSort) || 10,
        };
      } else if (modal.type === "caseStudy") {
        const isEdit = Boolean(cs?.dbId);
        url = isEdit ? `/api/admin/case-studies/${cs!.dbId}` : "/api/admin/case-studies";
        method = isEdit ? "PUT" : "POST";
        payload = {
          title: csTitle,
          slug: csSlug || slugifyLocal(csTitle),
          industry: csIndustry,
          clientRegion: csRegion,
          duration: csDuration,
          summary: csSummary,
          challenge: csChallenge,
          solution: csSolution,
          results: linesToList(csResults).map((line) => {
            const [metric, label] = line.split("|").map((p) => p.trim());
            return { metric: metric || "-", label: label || "Impact" };
          }),
          stack: commaToList(csStack),
          accent: csAccent,
          sortOrder: Number(csSort) || 10,
        };
      } else if (modal.type === "insight") {
        const isEdit = Boolean(ins?.dbId);
        url = isEdit ? `/api/admin/insights/${ins!.dbId}` : "/api/admin/insights";
        method = isEdit ? "PUT" : "POST";
        const paragraphs = insContent
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean);
        payload = {
          title: insTitle,
          slug: insSlug || slugifyLocal(insTitle),
          category: insCategory,
          readTime: insReadTime,
          publishedAt: insDate,
          author: insAuthor,
          authorRole: insAuthorRole,
          excerpt: insExcerpt,
          content: paragraphs.length > 0 ? paragraphs : linesToList(insContent),
          status: insStatus,
        };
      } else if (modal.type === "testimonial") {
        const isEdit = Boolean(test?.dbId);
        url = isEdit
          ? `/api/admin/testimonials/${test!.dbId}`
          : "/api/admin/testimonials";
        method = isEdit ? "PUT" : "POST";
        payload = {
          author: tAuthor,
          role: tRole,
          company: tCompany,
          region: tRegion,
          rating: Number(tRating) || 5,
          projectType: tProjectType,
          quote: tQuote,
          sortOrder: Number(tSort) || 10,
        };
      } else if (modal.type === "inquiry") {
        url = `/api/admin/inquiries/${modal.item.id}`;
        method = "PATCH";
        payload = { status: inqStatus, adminNotes: inqNotes };
      }

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Operation failed");
      }
      onSaved("Saved changes successfully.");
    } catch (err) {
      onError(err instanceof Error ? err.message : "Failed to save changes.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteInquiry() {
    if (modal.type !== "inquiry") return;
    if (!window.confirm("Delete this inquiry permanently?")) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/inquiries/${modal.item.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      onSaved("Inquiry deleted.");
    } catch {
      onError("Failed to delete inquiry.");
    } finally {
      setSaving(false);
    }
  }

  const titleMap: Record<AdminModalKind["type"], string> = {
    service: svc ? "Edit Service" : "Add New Service",
    specialized: spec ? "Edit Specialized Service" : "Add Specialized Service",
    product: prod ? "Edit Product" : "Add New Product",
    industry: ind ? "Edit Industry" : "Add New Industry",
    caseStudy: cs ? "Edit Case Study" : "Add New Case Study",
    insight: ins ? "Edit Insight Post" : "Publish New Insight Post",
    testimonial: test ? "Edit Testimonial" : "Add Testimonial",
    inquiry: `Inquiry ${inq?.referenceId ?? ""}`,
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0062e6] focus:bg-white focus:outline-none";
  const labelClass = "block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-[#f8faff]">
          <h2 className="text-lg font-extrabold text-[#0b1528]">
            {titleMap[modal.type]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-200/60 hover:text-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-4">
          {modal.type === "service" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Service Title *</label>
                  <input
                    required
                    value={svcTitle}
                    onChange={(e) => {
                      setSvcTitle(e.target.value);
                      if (!svc) setSvcSlug(slugifyLocal(e.target.value));
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Short Title *</label>
                  <input
                    required
                    value={svcShortTitle}
                    onChange={(e) => setSvcShortTitle(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>URL Slug *</label>
                  <input
                    required
                    value={svcSlug}
                    onChange={(e) => setSvcSlug(slugifyLocal(e.target.value))}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Category</label>
                  <select
                    value={svcCategory}
                    onChange={(e) =>
                      setSvcCategory(e.target.value as DbServiceItem["category"])
                    }
                    className={inputClass}
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="AI & Cloud">AI &amp; Cloud</option>
                    <option value="Enterprise">Enterprise</option>
                    <option value="Engagement">Engagement</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Icon</label>
                  <select
                    value={svcIcon}
                    onChange={(e) => setSvcIcon(e.target.value)}
                    className={inputClass}
                  >
                    {SERVICE_ICONS.map((ic) => (
                      <option key={ic} value={ic}>
                        {ic}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <div>
                  <label className={labelClass}>Accent Color</label>
                  <select
                    value={svcAccent}
                    onChange={(e) =>
                      setSvcAccent(e.target.value === "orange" ? "orange" : "blue")
                    }
                    className={inputClass}
                  >
                    <option value="blue">Blue Gradient</option>
                    <option value="orange">Orange Flame</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Sort Order</label>
                  <input
                    type="number"
                    value={svcSort}
                    onChange={(e) => setSvcSort(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <label className="flex items-center gap-2.5 pt-5 cursor-pointer text-sm font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={svcPublished}
                    onChange={(e) => setSvcPublished(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#0062e6]"
                  />
                  Published on Website
                </label>
              </div>

              <div>
                <label className={labelClass}>Summary *</label>
                <textarea
                  required
                  rows={2}
                  value={svcSummary}
                  onChange={(e) => setSvcSummary(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Hero Pitch</label>
                <textarea
                  rows={2}
                  value={svcHeroPitch}
                  onChange={(e) => setSvcHeroPitch(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Deliverables (one per line)</label>
                <textarea
                  rows={3}
                  value={svcDeliverables}
                  onChange={(e) => setSvcDeliverables(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Technologies (comma-separated)</label>
                <input
                  value={svcTech}
                  onChange={(e) => setSvcTech(e.target.value)}
                  placeholder="Next.js, Node.js, PostgreSQL"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Outcomes (Label | Value, one per line)</label>
                <textarea
                  rows={2}
                  value={svcOutcomes}
                  onChange={(e) => setSvcOutcomes(e.target.value)}
                  placeholder="Release Velocity | 2.5x Faster"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>FAQs (Question | Answer, one per line)</label>
                <textarea
                  rows={2}
                  value={svcFaqs}
                  onChange={(e) => setSvcFaqs(e.target.value)}
                  placeholder="How long does onboarding take? | Within 5 business days."
                  className={inputClass}
                />
              </div>
            </>
          )}

          {modal.type === "specialized" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Name *</label>
                  <input
                    required
                    value={specName}
                    onChange={(e) => {
                      setSpecName(e.target.value);
                      if (!spec) setSpecSlug(slugifyLocal(e.target.value));
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Anchor Slug *</label>
                  <input
                    required
                    value={specSlug}
                    onChange={(e) => setSpecSlug(slugifyLocal(e.target.value))}
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Menu Group</label>
                  <select
                    value={specCategory}
                    onChange={(e) =>
                      setSpecCategory(
                        e.target.value === "Enterprise Focused"
                          ? "Enterprise Focused"
                          : "Top Services"
                      )
                    }
                    className={inputClass}
                  >
                    <option value="Top Services">Top Services</option>
                    <option value="Enterprise Focused">Enterprise Focused</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Target Link</label>
                  <input
                    value={specHref}
                    onChange={(e) => setSpecHref(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Sort Order</label>
                  <input
                    type="number"
                    value={specSort}
                    onChange={(e) => setSpecSort(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>Summary *</label>
                <textarea
                  required
                  rows={3}
                  value={specSummary}
                  onChange={(e) => setSpecSummary(e.target.value)}
                  className={inputClass}
                />
              </div>
            </>
          )}

          {modal.type === "product" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Product Name *</label>
                  <input
                    required
                    value={prodName}
                    onChange={(e) => {
                      setProdName(e.target.value);
                      if (!prod) setProdSlug(slugifyLocal(e.target.value));
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Anchor Slug *</label>
                  <input
                    required
                    value={prodSlug}
                    onChange={(e) => setProdSlug(slugifyLocal(e.target.value))}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Category</label>
                  <select
                    value={prodCategory}
                    onChange={(e) =>
                      setProdCategory(e.target.value as DbProductItem["category"])
                    }
                    className={inputClass}
                  >
                    <option value="Fintech">Fintech</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="LMS">LMS</option>
                    <option value="AI Solution">AI Solution</option>
                    <option value="Cyber Security">Cyber Security</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Accent</label>
                  <select
                    value={prodAccent}
                    onChange={(e) =>
                      setProdAccent(e.target.value === "orange" ? "orange" : "blue")
                    }
                    className={inputClass}
                  >
                    <option value="blue">Blue</option>
                    <option value="orange">Orange</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Sort Order</label>
                  <input
                    type="number"
                    value={prodSort}
                    onChange={(e) => setProdSort(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Tagline *</label>
                <input
                  required
                  value={prodTagline}
                  onChange={(e) => setProdTagline(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Description *</label>
                <textarea
                  required
                  rows={3}
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Key Highlights (one per line)</label>
                <textarea
                  rows={3}
                  value={prodHighlights}
                  onChange={(e) => setProdHighlights(e.target.value)}
                  className={inputClass}
                />
              </div>
            </>
          )}

          {modal.type === "industry" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Industry Name *</label>
                  <input
                    required
                    value={indName}
                    onChange={(e) => {
                      setIndName(e.target.value);
                      if (!ind) setIndSlug(slugifyLocal(e.target.value));
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Anchor Slug *</label>
                  <input
                    required
                    value={indSlug}
                    onChange={(e) => setIndSlug(slugifyLocal(e.target.value))}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <div>
                  <label className={labelClass}>Icon</label>
                  <select
                    value={indIcon}
                    onChange={(e) => setIndIcon(e.target.value)}
                    className={inputClass}
                  >
                    {INDUSTRY_ICONS.map((ic) => (
                      <option key={ic} value={ic}>
                        {ic}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Sort Order</label>
                  <input
                    type="number"
                    value={indSort}
                    onChange={(e) => setIndSort(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <label className="flex items-center gap-2 pt-5 text-sm font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={indFeatured}
                    onChange={(e) => setIndFeatured(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#0062e6]"
                  />
                  Show on Homepage
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Tagline *</label>
                  <input
                    required
                    value={indTagline}
                    onChange={(e) => setIndTagline(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Impact Metric</label>
                  <input
                    value={indMetric}
                    onChange={(e) => setIndMetric(e.target.value)}
                    placeholder="e.g. 99.99% Uptime"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Description *</label>
                <textarea
                  required
                  rows={3}
                  value={indDesc}
                  onChange={(e) => setIndDesc(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Solutions Delivered (one per line)</label>
                <textarea
                  rows={3}
                  value={indSolutions}
                  onChange={(e) => setIndSolutions(e.target.value)}
                  className={inputClass}
                />
              </div>
            </>
          )}

          {modal.type === "caseStudy" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Project Title *</label>
                  <input
                    required
                    value={csTitle}
                    onChange={(e) => {
                      setCsTitle(e.target.value);
                      if (!cs) setCsSlug(slugifyLocal(e.target.value));
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>URL Slug *</label>
                  <input
                    required
                    value={csSlug}
                    onChange={(e) => setCsSlug(slugifyLocal(e.target.value))}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Industry *</label>
                  <input
                    required
                    value={csIndustry}
                    onChange={(e) => setCsIndustry(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Client Region *</label>
                  <input
                    required
                    value={csRegion}
                    onChange={(e) => setCsRegion(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Duration *</label>
                  <input
                    required
                    value={csDuration}
                    onChange={(e) => setCsDuration(e.target.value)}
                    placeholder="12 Weeks"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Accent Color</label>
                  <select
                    value={csAccent}
                    onChange={(e) =>
                      setCsAccent(e.target.value === "orange" ? "orange" : "blue")
                    }
                    className={inputClass}
                  >
                    <option value="blue">Blue Gradient</option>
                    <option value="orange">Orange Flame</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Sort Order</label>
                  <input
                    type="number"
                    value={csSort}
                    onChange={(e) => setCsSort(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Executive Summary *</label>
                <textarea
                  required
                  rows={2}
                  value={csSummary}
                  onChange={(e) => setCsSummary(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>The Challenge</label>
                <textarea
                  rows={2}
                  value={csChallenge}
                  onChange={(e) => setCsChallenge(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Engineering Solution</label>
                <textarea
                  rows={2}
                  value={csSolution}
                  onChange={(e) => setCsSolution(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Results (Metric | Label, one per line)</label>
                <textarea
                  rows={3}
                  value={csResults}
                  onChange={(e) => setCsResults(e.target.value)}
                  placeholder="92% | Faster Payout Settlement"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Tech Stack (comma-separated)</label>
                <input
                  value={csStack}
                  onChange={(e) => setCsStack(e.target.value)}
                  placeholder="Next.js, Node.js, PostgreSQL"
                  className={inputClass}
                />
              </div>
            </>
          )}

          {modal.type === "insight" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Post Title *</label>
                  <input
                    required
                    value={insTitle}
                    onChange={(e) => {
                      setInsTitle(e.target.value);
                      if (!ins) setInsSlug(slugifyLocal(e.target.value));
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>URL Slug *</label>
                  <input
                    required
                    value={insSlug}
                    onChange={(e) => setInsSlug(slugifyLocal(e.target.value))}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className={labelClass}>Category</label>
                  <input
                    value={insCategory}
                    onChange={(e) => setInsCategory(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Read Time</label>
                  <input
                    value={insReadTime}
                    onChange={(e) => setInsReadTime(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Publish Date</label>
                  <input
                    type="date"
                    value={insDate}
                    onChange={(e) => setInsDate(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Status</label>
                  <select
                    value={insStatus}
                    onChange={(e) =>
                      setInsStatus(e.target.value === "draft" ? "draft" : "published")
                    }
                    className={inputClass}
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Author Name</label>
                  <input
                    value={insAuthor}
                    onChange={(e) => setInsAuthor(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Author Role</label>
                  <input
                    value={insAuthorRole}
                    onChange={(e) => setInsAuthorRole(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Excerpt *</label>
                <textarea
                  required
                  rows={2}
                  value={insExcerpt}
                  onChange={(e) => setInsExcerpt(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Article Content (separate paragraphs with a blank line)
                </label>
                <textarea
                  required
                  rows={6}
                  value={insContent}
                  onChange={(e) => setInsContent(e.target.value)}
                  className={inputClass}
                />
              </div>
            </>
          )}

          {modal.type === "testimonial" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Client Name *</label>
                  <input
                    required
                    value={tAuthor}
                    onChange={(e) => setTAuthor(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Role *</label>
                  <input
                    required
                    value={tRole}
                    onChange={(e) => setTRole(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Company *</label>
                  <input
                    required
                    value={tCompany}
                    onChange={(e) => setTCompany(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Region</label>
                  <input
                    value={tRegion}
                    onChange={(e) => setTRegion(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Rating (1–5)</label>
                  <select
                    value={tRating}
                    onChange={(e) => setTRating(e.target.value)}
                    className={inputClass}
                  >
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Project Type</label>
                  <input
                    value={tProjectType}
                    onChange={(e) => setTProjectType(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Sort Order</label>
                  <input
                    type="number"
                    value={tSort}
                    onChange={(e) => setTSort(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Quote *</label>
                <textarea
                  required
                  rows={4}
                  value={tQuote}
                  onChange={(e) => setTQuote(e.target.value)}
                  className={inputClass}
                />
              </div>
            </>
          )}

          {modal.type === "inquiry" && inq && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl bg-[#f5f8ff] border border-[#e2eaf6] p-4 text-sm">
                <div>
                  <p className="text-xs font-bold text-slate-500">Client Name</p>
                  <p className="font-bold text-[#0b1528]">{inq.name}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500">Work Email</p>
                  <a
                    href={`mailto:${inq.email}`}
                    className="font-semibold text-[#0062e6] hover:underline"
                  >
                    {inq.email}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500">Company</p>
                  <p className="font-medium text-slate-800">{inq.company || "—"}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500">Phone / WhatsApp</p>
                  <p className="font-medium text-slate-800">{inq.phone || "—"}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500">Service</p>
                  <p className="font-medium text-slate-800">{inq.service || "—"}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500">Budget &amp; Model</p>
                  <p className="font-medium text-slate-800">
                    {inq.budget || "—"} • {inq.engagement || "—"}
                  </p>
                </div>
              </div>

              <div>
                <label className={labelClass}>Project Brief</label>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {inq.message}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Lead Status</label>
                  <select
                    value={inqStatus}
                    onChange={(e) =>
                      setInqStatus(e.target.value as InquiryRecord["status"])
                    }
                    className={inputClass}
                  >
                    <option value="new">New</option>
                    <option value="in_review">In Review</option>
                    <option value="contacted">Contacted</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Submitted At</label>
                  <input disabled value={inq.createdAt} className={inputClass} />
                </div>
              </div>

              <div>
                <label className={labelClass}>Internal Admin Notes</label>
                <textarea
                  rows={3}
                  value={inqNotes}
                  onChange={(e) => setInqNotes(e.target.value)}
                  placeholder="Add follow-up notes, meeting schedule, or proposal status..."
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {/* Footer Buttons */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            {modal.type === "inquiry" ? (
              <button
                type="button"
                disabled={saving}
                onClick={handleDeleteInquiry}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-100 transition-colors"
              >
                <Trash2 className="h-4 w-4" /> Delete Inquiry
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-2.5 text-sm font-bold text-white shadow-md hover:brightness-110 disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" /> Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
