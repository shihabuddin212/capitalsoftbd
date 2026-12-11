"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  FileText,
  Briefcase,
  Package,
  Globe2,
  FolderKanban,
  Quote,
  Settings,
  Plus,
  Search,
  Pencil,
  Trash2,
  ExternalLink,
  LogOut,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  Database,
  ShieldCheck,
  KeyRound,
  Star,
} from "lucide-react";
import type {
  DbServiceItem,
  DbSpecializedServiceItem,
  DbIndustryItem,
  DbProductItem,
  DbCaseStudyItem,
  DbInsightPost,
  DbTestimonialItem,
  InquiryRecord,
  SiteSettingsData,
} from "@/lib/content-service";
import { AdminEntityModal, type AdminModalKind } from "./AdminEntityModal";

type TabId =
  | "overview"
  | "inquiries"
  | "insights"
  | "services"
  | "products"
  | "industries"
  | "caseStudies"
  | "testimonials"
  | "settings";

interface OverviewStats {
  inquiriesTotal: number;
  inquiriesNew: number;
  servicesTotal: number;
  specializedServicesTotal: number;
  productsTotal: number;
  industriesTotal: number;
  caseStudiesTotal: number;
  insightsTotal: number;
  insightsPublished: number;
  testimonialsTotal: number;
  subscribersTotal: number;
}

export interface AdminInitialData {
  stats: OverviewStats;
  system: {
    nodeVersion: string;
    dbSizeBytes: number;
    environment: string;
  };
  inquiries: InquiryRecord[];
  services: DbServiceItem[];
  specializedServices: DbSpecializedServiceItem[];
  products: DbProductItem[];
  industries: DbIndustryItem[];
  caseStudies: DbCaseStudyItem[];
  insights: DbInsightPost[];
  testimonials: DbTestimonialItem[];
  settings: SiteSettingsData;
}

export function AdminDashboardClient({
  username,
  initialData,
}: {
  username: string;
  initialData: AdminInitialData;
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );
  const [modal, setModal] = useState<AdminModalKind | null>(null);

  // Data states
  const [stats, setStats] = useState<OverviewStats | null>(initialData.stats);
  const [systemInfo, setSystemInfo] = useState<{
    nodeVersion: string;
    dbSizeBytes: number;
    environment: string;
  } | null>(initialData.system);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(initialData.inquiries);
  const [inquiryFilter, setInquiryFilter] = useState<string>("all");
  const [services, setServices] = useState<DbServiceItem[]>(initialData.services);
  const [specializedServices, setSpecializedServices] = useState<
    DbSpecializedServiceItem[]
  >(initialData.specializedServices);
  const [servicesSubTab, setServicesSubTab] = useState<"core" | "specialized">("core");
  const [products, setProducts] = useState<DbProductItem[]>(initialData.products);
  const [industries, setIndustries] = useState<DbIndustryItem[]>(initialData.industries);
  const [caseStudies, setCaseStudies] = useState<DbCaseStudyItem[]>(initialData.caseStudies);
  const [insights, setInsights] = useState<DbInsightPost[]>(initialData.insights);
  const [testimonials, setTestimonials] = useState<DbTestimonialItem[]>(
    initialData.testimonials
  );
  const [settings, setSettings] = useState<SiteSettingsData | null>(initialData.settings);

  // Password form state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savingSettings, setSavingSettings] = useState(false);

  const showToast = useCallback((type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const loadAllData = useCallback(async () => {
    setLoading(true);
    try {
      const [
        ovRes,
        inqRes,
        svcRes,
        specRes,
        prodRes,
        indRes,
        csRes,
        insRes,
        testRes,
        setRes,
      ] = await Promise.all([
        fetch("/api/admin/overview"),
        fetch("/api/admin/inquiries"),
        fetch("/api/admin/services"),
        fetch("/api/admin/specialized-services"),
        fetch("/api/admin/products"),
        fetch("/api/admin/industries"),
        fetch("/api/admin/case-studies"),
        fetch("/api/admin/insights"),
        fetch("/api/admin/testimonials"),
        fetch("/api/admin/settings"),
      ]);

      if (ovRes.status === 401) {
        router.push("/admin/login");
        return;
      }

      const [ov, inq, svc, spec, prod, ind, cs, ins, test, sett] =
        await Promise.all([
          ovRes.json(),
          inqRes.json(),
          svcRes.json(),
          specRes.json(),
          prodRes.json(),
          indRes.json(),
          csRes.json(),
          insRes.json(),
          testRes.json(),
          setRes.json(),
        ]);

      setStats(ov.stats ?? null);
      setSystemInfo(ov.system ?? null);
      setInquiries(inq.items ?? []);
      setServices(svc.items ?? []);
      setSpecializedServices(spec.items ?? []);
      setProducts(prod.items ?? []);
      setIndustries(ind.items ?? []);
      setCaseStudies(cs.items ?? []);
      setInsights(ins.items ?? []);
      setTestimonials(test.items ?? []);
      setSettings(sett.settings ?? null);
    } catch {
      showToast("error", "Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  }, [router, showToast]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleDelete(endpoint: string, label: string) {
    if (!window.confirm(`Remove "${label}" permanently?`)) return;
    try {
      const res = await fetch(endpoint, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      showToast("success", `Removed "${label}".`);
      loadAllData();
    } catch {
      showToast("error", `Failed to remove "${label}".`);
    }
  }

  async function handleQuickInquiryStatus(id: number, status: string) {
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed");
      showToast("success", "Inquiry status updated.");
      loadAllData();
    } catch {
      showToast("error", "Could not update status.");
    }
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error("Failed");
      showToast("success", "Website settings saved & published.");
      loadAllData();
    } catch {
      showToast("error", "Failed to update settings.");
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleUpdatePassword(e: React.FormEvent) {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          passwordUpdate: { currentPassword, newPassword },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Password update failed");
      setCurrentPassword("");
      setNewPassword("");
      showToast("success", "Admin password updated successfully.");
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Failed to update password.");
    } finally {
      setSavingSettings(false);
    }
  }

  const navItems: Array<{
    id: TabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    {
      id: "inquiries",
      label: "Inquiries",
      icon: Inbox,
      badge: stats?.inquiriesNew || undefined,
    },
    { id: "insights", label: "Insights & Posts", icon: FileText, badge: insights.length },
    { id: "services", label: "Services", icon: Briefcase, badge: services.length },
    { id: "products", label: "Products", icon: Package, badge: products.length },
    { id: "industries", label: "Industries", icon: Globe2, badge: industries.length },
    {
      id: "caseStudies",
      label: "Case Studies",
      icon: FolderKanban,
      badge: caseStudies.length,
    },
    {
      id: "testimonials",
      label: "Testimonials",
      icon: Quote,
      badge: testimonials.length,
    },
    { id: "settings", label: "Site Settings", icon: Settings },
  ];

  const openCreateModal = () => {
    if (activeTab === "services") {
      setModal(
        servicesSubTab === "core" ? { type: "service" } : { type: "specialized" }
      );
    } else if (activeTab === "products") setModal({ type: "product" });
    else if (activeTab === "industries") setModal({ type: "industry" });
    else if (activeTab === "caseStudies") setModal({ type: "caseStudy" });
    else if (activeTab === "insights") setModal({ type: "insight" });
    else if (activeTab === "testimonials") setModal({ type: "testimonial" });
  };

  const canCreate = [
    "services",
    "products",
    "industries",
    "caseStudies",
    "insights",
    "testimonials",
  ].includes(activeTab);

  const q = search.trim().toLowerCase();

  const statusBadge = (st: string) => {
    const map: Record<string, string> = {
      new: "bg-orange-100 text-[#ff5e00] border-orange-200",
      in_review: "bg-blue-100 text-[#0062e6] border-blue-200",
      contacted: "bg-emerald-100 text-emerald-700 border-emerald-200",
      archived: "bg-slate-100 text-slate-600 border-slate-200",
      published: "bg-emerald-100 text-emerald-700 border-emerald-200",
      draft: "bg-amber-100 text-amber-700 border-amber-200",
    };
    return map[st] ?? "bg-slate-100 text-slate-700 border-slate-200";
  };

  return (
    <div className="min-h-screen bg-[#f3f6fc] flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-68 shrink-0 bg-[#060e24] text-slate-200 flex flex-col border-r border-white/10 transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center rounded-xl bg-white px-3 py-1.5">
            <Image
              src="/images/capital-soft-bd-logo.png"
              alt="Capital Soft BD"
              width={140}
              height={40}
              className="h-7 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4 py-3 border-b border-white/10 flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-brand-gradient text-white flex items-center justify-center font-extrabold text-sm">
            {username.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-white truncate">{username}</p>
            <p className="text-[11px] text-[#00a6ff] flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" /> Super Admin
            </p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSearch("");
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all ${
                  active
                    ? "bg-brand-gradient text-white shadow-md"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="inline-flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active
                        ? "bg-white/20 text-white"
                        : item.id === "inquiries" && stats?.inquiriesNew
                        ? "bg-[#ff5e00] text-white"
                        : "bg-white/10 text-slate-300"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10 transition-colors"
          >
            <span>Open Live Website</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-red-500/15 border border-red-400/20 px-3.5 py-2.5 text-xs font-semibold text-red-300 hover:bg-red-500/25 transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#e2eaf6] px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-xl border border-slate-200 p-2 text-slate-700"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-xl font-extrabold text-[#0b1528] tracking-tight">
                {navItems.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="text-xs text-slate-500">
                Capital Soft BD CMS, Leads &amp; Site Configuration
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            {activeTab !== "overview" && activeTab !== "settings" && (
              <div className="relative">
                <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search..."
                  className="rounded-xl border border-slate-200 bg-[#f8faff] pl-9 pr-3 py-2 text-sm text-slate-800 focus:border-[#0062e6] focus:bg-white focus:outline-none w-44 sm:w-56"
                />
              </div>
            )}

            <button
              type="button"
              onClick={loadAllData}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              title="Refresh data"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            {canCreate && (
              <button
                type="button"
                onClick={openCreateModal}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gradient px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-md hover:brightness-110 transition-all"
              >
                <Plus className="h-4 w-4" />
                <span>Add New</span>
              </button>
            )}
          </div>
        </header>

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50">
            <div
              className={`flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-bold shadow-xl border ${
                toast.type === "success"
                  ? "bg-emerald-600 text-white border-emerald-500"
                  : "bg-red-600 text-white border-red-500"
              }`}
            >
              {toast.type === "success" ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <AlertCircle className="h-4 w-4" />
              )}
              <span>{toast.text}</span>
            </div>
          </div>
        )}

        {/* Workspace Body */}
        <div className="p-4 sm:p-8 flex-1 space-y-6">
          {/* 1. OVERVIEW */}
          {activeTab === "overview" && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {[
                  {
                    label: "Client Inquiries",
                    value: stats?.inquiriesTotal ?? 0,
                    sub: `${stats?.inquiriesNew ?? 0} new pending review`,
                    accent: "text-[#ff5e00]",
                    tab: "inquiries" as TabId,
                  },
                  {
                    label: "Active Services",
                    value:
                      (stats?.servicesTotal ?? 0) +
                      (stats?.specializedServicesTotal ?? 0),
                    sub: `${stats?.servicesTotal ?? 0} core + ${
                      stats?.specializedServicesTotal ?? 0
                    } specialized`,
                    accent: "text-[#002884]",
                    tab: "services" as TabId,
                  },
                  {
                    label: "Products & Industries",
                    value: (stats?.productsTotal ?? 0) + (stats?.industriesTotal ?? 0),
                    sub: `${stats?.productsTotal ?? 0} products • ${
                      stats?.industriesTotal ?? 0
                    } industries`,
                    accent: "text-[#0062e6]",
                    tab: "products" as TabId,
                  },
                  {
                    label: "Insights & Cases",
                    value: (stats?.insightsTotal ?? 0) + (stats?.caseStudiesTotal ?? 0),
                    sub: `${stats?.insightsPublished ?? 0} posts • ${
                      stats?.caseStudiesTotal ?? 0
                    } case studies`,
                    accent: "text-emerald-600",
                    tab: "insights" as TabId,
                  },
                ].map((card) => (
                  <button
                    key={card.label}
                    type="button"
                    onClick={() => setActiveTab(card.tab)}
                    className="text-left rounded-2xl bg-white border border-[#e2eaf6] p-5 hover:border-[#0062e6]/50 hover:shadow-md transition-all"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {card.label}
                    </p>
                    <p className={`mt-2 text-3xl font-extrabold font-mono ${card.accent}`}>
                      {card.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{card.sub}</p>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Recent Inquiries */}
                <div className="lg:col-span-8 rounded-2xl bg-white border border-[#e2eaf6] overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                    <h2 className="text-base font-extrabold text-[#0b1528]">
                      Recent Project Inquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("inquiries")}
                      className="text-xs font-bold text-[#0062e6] hover:text-[#ff5e00]"
                    >
                      Manage All →
                    </button>
                  </div>
                  {inquiries.length === 0 ? (
                    <div className="p-8 text-center text-sm text-slate-500">
                      No inquiries submitted yet. New leads from /contact will appear here.
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {inquiries.slice(0, 5).map((inq) => (
                        <div
                          key={inq.id}
                          onClick={() => setModal({ type: "inquiry", item: inq })}
                          className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#f8faff] cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-bold text-[#0b1528] truncate">
                                {inq.name}
                              </p>
                              <span className="font-mono text-[11px] text-slate-400">
                                {inq.referenceId}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 truncate mt-0.5">
                              {inq.email} • {inq.service || "General Inquiry"}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase ${statusBadge(
                              inq.status
                            )}`}
                          >
                            {inq.status.replace("_", " ")}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick Actions + VPS Health */}
                <div className="lg:col-span-4 space-y-5">
                  <div className="rounded-2xl bg-white border border-[#e2eaf6] p-6 space-y-3">
                    <h2 className="text-base font-extrabold text-[#0b1528]">
                      Quick Content Actions
                    </h2>
                    <div className="grid grid-cols-1 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setModal({ type: "insight" })}
                        className="w-full rounded-xl bg-[#f5f8ff] border border-[#dce6f7] px-4 py-2.5 text-left text-xs font-bold text-[#002884] hover:bg-[#eef4ff]"
                      >
                        + Publish New Insight / Blog Post
                      </button>
                      <button
                        type="button"
                        onClick={() => setModal({ type: "service" })}
                        className="w-full rounded-xl bg-[#f5f8ff] border border-[#dce6f7] px-4 py-2.5 text-left text-xs font-bold text-[#002884] hover:bg-[#eef4ff]"
                      >
                        + Add New Core Service
                      </button>
                      <button
                        type="button"
                        onClick={() => setModal({ type: "product" })}
                        className="w-full rounded-xl bg-[#f5f8ff] border border-[#dce6f7] px-4 py-2.5 text-left text-xs font-bold text-[#002884] hover:bg-[#eef4ff]"
                      >
                        + Add New Software Product
                      </button>
                      <button
                        type="button"
                        onClick={() => setModal({ type: "caseStudy" })}
                        className="w-full rounded-xl bg-[#f5f8ff] border border-[#dce6f7] px-4 py-2.5 text-left text-xs font-bold text-[#002884] hover:bg-[#eef4ff]"
                      >
                        + Add New Case Study
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#060e24] text-white p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00a6ff]">
                      <Database className="h-4 w-4" /> Backend &amp; VPS Runtime
                    </div>
                    <div className="space-y-2 text-xs text-slate-300">
                      <div className="flex justify-between">
                        <span>Database Engine</span>
                        <span className="font-mono text-emerald-300 font-semibold">
                          SQLite (WAL)
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>DB File Size</span>
                        <span className="font-mono text-white">
                          {systemInfo
                            ? `${(systemInfo.dbSizeBytes / 1024).toFixed(1)} KB`
                            : "—"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Node.js Runtime</span>
                        <span className="font-mono text-white">
                          {systemInfo?.nodeVersion || "v24"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Newsletter Leads</span>
                        <span className="font-mono text-[#ffa800]">
                          {stats?.subscribersTotal ?? 0}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* 2. INQUIRIES */}
          {activeTab === "inquiries" && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {["all", "new", "in_review", "contacted", "archived"].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setInquiryFilter(f)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold capitalize border transition-all ${
                      inquiryFilter === f
                        ? "bg-brand-gradient text-white border-transparent"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {f.replace("_", " ")}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl bg-white border border-[#e2eaf6] overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#f8faff] border-b border-slate-100 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-3.5">Ref / Client</th>
                      <th className="px-5 py-3.5">Contact</th>
                      <th className="px-5 py-3.5">Service &amp; Budget</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {inquiries
                      .filter(
                        (i) =>
                          (inquiryFilter === "all" || i.status === inquiryFilter) &&
                          (!q ||
                            i.name.toLowerCase().includes(q) ||
                            i.email.toLowerCase().includes(q) ||
                            i.referenceId.toLowerCase().includes(q))
                      )
                      .map((inq) => (
                        <tr key={inq.id} className="hover:bg-[#f8faff]">
                          <td className="px-5 py-4">
                            <p className="font-bold text-[#0b1528]">{inq.name}</p>
                            <p className="text-xs font-mono text-slate-400">
                              {inq.referenceId} • {inq.company || "Individual"}
                            </p>
                          </td>
                          <td className="px-5 py-4">
                            <p className="text-xs font-semibold text-[#0062e6]">
                              {inq.email}
                            </p>
                            <p className="text-xs text-slate-500">{inq.phone || "—"}</p>
                          </td>
                          <td className="px-5 py-4">
                            <p className="text-xs font-semibold text-slate-800">
                              {inq.service || "—"}
                            </p>
                            <p className="text-xs text-slate-500">{inq.budget || "—"}</p>
                          </td>
                          <td className="px-5 py-4">
                            <select
                              value={inq.status}
                              onChange={(e) =>
                                handleQuickInquiryStatus(inq.id, e.target.value)
                              }
                              className={`rounded-full border px-2.5 py-1 text-xs font-bold ${statusBadge(
                                inq.status
                              )}`}
                            >
                              <option value="new">New</option>
                              <option value="in_review">In Review</option>
                              <option value="contacted">Contacted</option>
                              <option value="archived">Archived</option>
                            </select>
                          </td>
                          <td className="px-5 py-4 text-right space-x-2">
                            <button
                              type="button"
                              onClick={() => setModal({ type: "inquiry", item: inq })}
                              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                            >
                              View / Notes
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(
                                  `/api/admin/inquiries/${inq.id}`,
                                  inq.referenceId
                                )
                              }
                              className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50 inline-flex align-middle"
                              aria-label="Delete inquiry"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
                {inquiries.length === 0 && (
                  <div className="p-10 text-center text-sm text-slate-500">
                    No client inquiries recorded yet.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 3. INSIGHTS & POSTS */}
          {activeTab === "insights" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {insights
                .filter(
                  (p) =>
                    !q ||
                    p.title.toLowerCase().includes(q) ||
                    p.category.toLowerCase().includes(q)
                )
                .map((post) => (
                  <div
                    key={post.dbId}
                    className="rounded-2xl bg-white border border-[#e2eaf6] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-bold text-[#0062e6]">
                          {post.category}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase ${statusBadge(
                            post.status
                          )}`}
                        >
                          {post.status}
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-[#0b1528] leading-snug">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-xs text-slate-600 line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500">{post.publishedAt}</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setModal({ type: "insight", item: post })}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                        >
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(`/api/admin/insights/${post.dbId}`, post.title)
                          }
                          className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* 4. SERVICES */}
          {activeTab === "services" && (
            <div className="space-y-5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setServicesSubTab("core")}
                  className={`rounded-xl px-4 py-2 text-xs font-bold border ${
                    servicesSubTab === "core"
                      ? "bg-brand-gradient text-white border-transparent"
                      : "bg-white text-slate-700 border-slate-200"
                  }`}
                >
                  Core Services ({services.length})
                </button>
                <button
                  type="button"
                  onClick={() => setServicesSubTab("specialized")}
                  className={`rounded-xl px-4 py-2 text-xs font-bold border ${
                    servicesSubTab === "specialized"
                      ? "bg-brand-gradient text-white border-transparent"
                      : "bg-white text-slate-700 border-slate-200"
                  }`}
                >
                  Specialized Services ({specializedServices.length})
                </button>
              </div>

              {servicesSubTab === "core" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {services
                    .filter(
                      (s) =>
                        !q ||
                        s.title.toLowerCase().includes(q) ||
                        s.category.toLowerCase().includes(q)
                    )
                    .map((svc) => (
                      <div
                        key={svc.dbId}
                        className="rounded-2xl bg-white border border-[#e2eaf6] p-6 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="rounded-full bg-[#eef4ff] px-2.5 py-0.5 text-[11px] font-bold text-[#002884]">
                              {svc.category}
                            </span>
                            <span
                              className={`text-[11px] font-bold ${
                                svc.isPublished ? "text-emerald-600" : "text-amber-600"
                              }`}
                            >
                              {svc.isPublished ? "Published" : "Hidden"}
                            </span>
                          </div>
                          <h3 className="text-base font-extrabold text-[#0b1528]">
                            {svc.title}
                          </h3>
                          <p className="mt-1.5 text-xs text-slate-600 line-clamp-3">
                            {svc.summary}
                          </p>
                        </div>
                        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                          <span className="font-mono text-[11px] text-slate-400">
                            /{svc.slug}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setModal({ type: "service", item: svc })}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                            >
                              <Pencil className="h-3.5 w-3.5" /> Edit
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(`/api/admin/services/${svc.dbId}`, svc.title)
                              }
                              className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {specializedServices
                    .filter((s) => !q || s.name.toLowerCase().includes(q))
                    .map((spec) => (
                      <div
                        key={spec.dbId}
                        className="rounded-2xl bg-white border border-[#e2eaf6] p-5 flex flex-col justify-between"
                      >
                        <div>
                          <span className="text-[11px] font-bold uppercase text-[#0062e6]">
                            {spec.category}
                          </span>
                          <h3 className="mt-1 text-base font-bold text-[#0b1528]">
                            {spec.name}
                          </h3>
                          <p className="mt-1 text-xs text-slate-600">{spec.summary}</p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setModal({ type: "specialized", item: spec })}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                          >
                            <Pencil className="h-3.5 w-3.5" /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(
                                `/api/admin/specialized-services/${spec.dbId}`,
                                spec.name
                              )
                            }
                            className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}

          {/* 5. PRODUCTS */}
          {activeTab === "products" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {products
                .filter(
                  (p) =>
                    !q ||
                    p.name.toLowerCase().includes(q) ||
                    p.category.toLowerCase().includes(q)
                )
                .map((prod) => (
                  <div
                    key={prod.dbId}
                    className="rounded-2xl bg-white border border-[#e2eaf6] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <span className="rounded-full bg-[#eef4ff] px-2.5 py-0.5 text-[11px] font-bold text-[#002884]">
                        {prod.category}
                      </span>
                      <h3 className="mt-3 text-base font-extrabold text-[#0b1528]">
                        {prod.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#0062e6]">
                        {prod.tagline}
                      </p>
                      <p className="mt-2 text-xs text-slate-600 line-clamp-3">
                        {prod.description}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="font-mono text-[11px] text-slate-400">
                        #{prod.id}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setModal({ type: "product", item: prod })}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                        >
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(`/api/admin/products/${prod.dbId}`, prod.name)
                          }
                          className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* 6. INDUSTRIES */}
          {activeTab === "industries" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {industries
                .filter((i) => !q || i.name.toLowerCase().includes(q))
                .map((ind) => (
                  <div
                    key={ind.dbId}
                    className="rounded-2xl bg-white border border-[#e2eaf6] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold text-[#ff5e00]">
                          {ind.impactMetric || "Vertical"}
                        </span>
                        {ind.isFeatured && (
                          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                            Homepage
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-extrabold text-[#0b1528]">{ind.name}</h3>
                      <p className="mt-1 text-xs text-slate-600 line-clamp-3">
                        {ind.description}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="font-mono text-[11px] text-slate-400">
                        #{ind.id}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setModal({ type: "industry", item: ind })}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                        >
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(`/api/admin/industries/${ind.dbId}`, ind.name)
                          }
                          className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* 7. CASE STUDIES */}
          {activeTab === "caseStudies" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {caseStudies
                .filter(
                  (c) =>
                    !q ||
                    c.title.toLowerCase().includes(q) ||
                    c.industry.toLowerCase().includes(q)
                )
                .map((cs) => (
                  <div
                    key={cs.dbId}
                    className="rounded-2xl bg-white border border-[#e2eaf6] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between text-xs font-bold text-[#0062e6] mb-2">
                        <span>{cs.industry}</span>
                        <span className="text-slate-400">{cs.duration}</span>
                      </div>
                      <h3 className="text-base font-extrabold text-[#0b1528]">{cs.title}</h3>
                      <p className="mt-2 text-xs text-slate-600 line-clamp-3">
                        {cs.summary}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500">{cs.clientRegion}</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setModal({ type: "caseStudy", item: cs })}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                        >
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(`/api/admin/case-studies/${cs.dbId}`, cs.title)
                          }
                          className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* 8. TESTIMONIALS */}
          {activeTab === "testimonials" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {testimonials
                .filter(
                  (t) =>
                    !q ||
                    t.author.toLowerCase().includes(q) ||
                    t.company.toLowerCase().includes(q)
                )
                .map((t) => (
                  <div
                    key={t.dbId}
                    className="rounded-2xl bg-white border border-[#e2eaf6] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-0.5 text-[#ffa800] mb-3">
                        {Array.from({ length: t.rating }).map((_, idx) => (
                          <Star key={idx} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed line-clamp-4">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-[#0b1528]">{t.author}</p>
                        <p className="text-xs text-slate-500">
                          {t.role}, {t.company}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setModal({ type: "testimonial", item: t })}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                        >
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(
                              `/api/admin/testimonials/${t.dbId}`,
                              t.author
                            )
                          }
                          className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* 9. SITE SETTINGS */}
          {activeTab === "settings" && settings && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleSaveSettings}
                className="lg:col-span-8 rounded-2xl bg-white border border-[#e2eaf6] p-6 sm:p-8 space-y-5"
              >
                <h2 className="text-lg font-extrabold text-[#0b1528]">
                  Website Contact, Brand &amp; Social Configuration
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                      Brand Name
                    </label>
                    <input
                      value={settings.name}
                      onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                      Legal Name
                    </label>
                    <input
                      value={settings.legalName}
                      onChange={(e) =>
                        setSettings({ ...settings, legalName: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Top Announcement Strip Text
                  </label>
                  <input
                    value={settings.announcementText}
                    onChange={(e) =>
                      setSettings({ ...settings, announcementText: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                      Primary Email
                    </label>
                    <input
                      value={settings.email}
                      onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                      Sales Email
                    </label>
                    <input
                      value={settings.salesEmail}
                      onChange={(e) =>
                        setSettings({ ...settings, salesEmail: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                      WhatsApp Number
                    </label>
                    <input
                      value={settings.phone}
                      onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                      WhatsApp Link
                    </label>
                    <input
                      value={settings.whatsappUrl}
                      onChange={(e) =>
                        setSettings({ ...settings, whatsappUrl: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Office Location
                  </label>
                  <input
                    value={settings.location}
                    onChange={(e) =>
                      setSettings({ ...settings, location: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                      LinkedIn URL
                    </label>
                    <input
                      value={settings.linkedinUrl}
                      onChange={(e) =>
                        setSettings({ ...settings, linkedinUrl: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                      Twitter (X) URL
                    </label>
                    <input
                      value={settings.twitterUrl}
                      onChange={(e) =>
                        setSettings({ ...settings, twitterUrl: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                      YouTube URL
                    </label>
                    <input
                      value={settings.youtubeUrl}
                      onChange={(e) =>
                        setSettings({ ...settings, youtubeUrl: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                      Facebook URL
                    </label>
                    <input
                      value={settings.facebookUrl}
                      onChange={(e) =>
                        setSettings({ ...settings, facebookUrl: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingSettings}
                  className="rounded-xl bg-brand-gradient px-6 py-3 text-sm font-bold text-white shadow-md hover:brightness-110 disabled:opacity-60"
                >
                  {savingSettings ? "Saving..." : "Save Site Configuration"}
                </button>
              </form>

              <form
                onSubmit={handleUpdatePassword}
                className="lg:col-span-4 rounded-2xl bg-white border border-[#e2eaf6] p-6 space-y-4 h-fit"
              >
                <div className="flex items-center gap-2 text-base font-extrabold text-[#0b1528]">
                  <KeyRound className="h-4 w-4 text-[#0062e6]" />
                  <span>Change Admin Password</span>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    Current Password
                  </label>
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                    New Password (min 6 chars)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#f8faff] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={savingSettings}
                  className="w-full rounded-xl bg-[#060e24] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0c193a] disabled:opacity-60"
                >
                  Update Password
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Create / Edit Modal */}
      {modal && (
        <AdminEntityModal
          modal={modal}
          onClose={() => setModal(null)}
          onSaved={(msg) => {
            setModal(null);
            showToast("success", msg);
            loadAllData();
          }}
          onError={(msg) => showToast("error", msg)}
        />
      )}
    </div>
  );
}
