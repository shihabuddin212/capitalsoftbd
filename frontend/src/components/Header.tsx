"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  PhoneCall,
  Sparkles,
  Star,
  BookOpen,
} from "lucide-react";
import {
  SERVICE_COLLABORATION_MODELS,
  HEADER_SERVICES_MENU,
  HEADER_INDUSTRIES_MENU,
  HEADER_PRODUCTS_MENU,
  HEADER_RESOURCES_MENU,
  CASE_STUDIES,
  TESTIMONIALS,
  type MegaMenuLink,
} from "@/data/site-data";
import type {
  SiteSettingsData,
  DbServiceItem,
  DbSpecializedServiceItem,
  DbIndustryItem,
  DbProductItem,
  DbCaseStudyItem,
  DbTestimonialItem,
} from "@/lib/content-service";

type MegaMenuType = "services" | "industries" | "products" | "resources";

interface HeaderProps {
  siteSettings?: SiteSettingsData;
  services?: DbServiceItem[];
  specializedServices?: DbSpecializedServiceItem[];
  industries?: DbIndustryItem[];
  products?: DbProductItem[];
  caseStudies?: DbCaseStudyItem[];
  testimonials?: DbTestimonialItem[];
}

function SectionBulletTitle({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 text-[13px] font-bold text-[#0b1528] mb-3.5">
      <span className="h-2 w-2 rounded-[2px] bg-[#0062e6] shrink-0" aria-hidden="true" />
      <span>{title}</span>
    </div>
  );
}

function MegaMenuLinksList({
  items,
  onNavigate,
}: {
  items: MegaMenuLink[];
  onNavigate: () => void;
}) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={`${item.label}-${item.href}`}>
          <Link
            href={item.href}
            onClick={onNavigate}
            className="block py-1 text-[13.5px] font-medium text-slate-600 hover:text-[#0062e6] hover:translate-x-0.5 transition-all"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Header({
  siteSettings,
  services,
  specializedServices,
  industries,
  products,
  caseStudies,
  testimonials,
}: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<{
    type: MegaMenuType;
    path: string;
  } | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<MegaMenuType | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = mobileOpenPath === pathname;
  const activeMenu = openMenu?.path === pathname ? openMenu.type : null;

  const setActiveMenu = (type: MegaMenuType | null) => {
    setOpenMenu(type ? { type, path: pathname } : null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Merge live DB records cleanly while preserving exact mega-menu structure
  const servicesColumns = useMemo(() => {
    if (!specializedServices || specializedServices.length === 0) {
      return HEADER_SERVICES_MENU;
    }

    const baseTop = [
      ...HEADER_SERVICES_MENU.topServicesCol1,
      ...HEADER_SERVICES_MENU.topServicesCol2,
    ];
    const baseTopLabels = new Set(baseTop.map((i) => i.label.toLowerCase()));
    const extraTop = specializedServices
      .filter((s) => s.category === "Top Services" && !baseTopLabels.has(s.name.toLowerCase()))
      .map((s) => ({ label: s.name, href: `/services#${s.id}` }));

    const coreExtras = (services ?? [])
      .filter(
        (s) =>
          !baseTopLabels.has(s.shortTitle.toLowerCase()) &&
          !baseTopLabels.has(s.title.toLowerCase()) &&
          !["custom software", "web & mobile apps", "ai & data systems", "cloud & devops", "enterprise & erp", "qa & security"].includes(
            s.shortTitle.toLowerCase()
          )
      )
      .map((s) => ({ label: s.shortTitle, href: `/services/${s.slug}` }));

    const allTop = [...baseTop, ...extraTop, ...coreExtras];
    const splitIndex = Math.ceil(allTop.length / 2);

    const baseEnt = HEADER_SERVICES_MENU.enterpriseFocused;
    const baseEntLabels = new Set(baseEnt.map((i) => i.label.toLowerCase()));
    const extraEnt = specializedServices
      .filter(
        (s) =>
          s.category === "Enterprise Focused" && !baseEntLabels.has(s.name.toLowerCase())
      )
      .map((s) => ({ label: s.name, href: `/services#${s.id}` }));

    return {
      topServicesCol1: allTop.slice(0, splitIndex),
      topServicesCol2: allTop.slice(splitIndex),
      enterpriseFocused: [...baseEnt, ...extraEnt],
    };
  }, [services, specializedServices]);

  const industriesColumns = useMemo(() => {
    if (!industries || industries.length === 0) {
      return HEADER_INDUSTRIES_MENU;
    }
    const baseAll = [...HEADER_INDUSTRIES_MENU.col1, ...HEADER_INDUSTRIES_MENU.col2];
    const baseHrefs = new Set(baseAll.map((i) => i.href));
    const extras = industries
      .filter((ind) => !baseHrefs.has(`/industries#${ind.id}`))
      .map((ind) => ({ label: ind.name, href: `/industries#${ind.id}` }));
    if (extras.length === 0) return HEADER_INDUSTRIES_MENU;
    const merged = [...baseAll, ...extras];
    const half = Math.ceil(merged.length / 2);
    return {
      col1: merged.slice(0, half),
      col2: merged.slice(half),
    };
  }, [industries]);

  const productsColumns = useMemo(() => {
    if (!products || products.length === 0) {
      return HEADER_PRODUCTS_MENU;
    }
    const byCat = (cat: string) =>
      products
        .filter((p) => p.category === cat)
        .map((p) => ({ label: p.name, href: `/products#${p.id}` }));
    return {
      fintech: byCat("Fintech"),
      healthcare: byCat("Healthcare"),
      lms: byCat("LMS"),
      aiSolution: byCat("AI Solution"),
      cyberSecurity: byCat("Cyber Security"),
    };
  }, [products]);

  const featuredCaseStudies = caseStudies && caseStudies.length > 0 ? caseStudies : CASE_STUDIES;
  const featuredTestimonial =
    testimonials && testimonials.length > 0 ? testimonials[0] : TESTIMONIALS[0];

  const announcementEmail = siteSettings?.email || "capitalsoftbd@gmail.com";
  const announcementText =
    siteSettings?.announcementText ||
    "Engineering AI-Ready Software, Node.js Backends & Dedicated Tech Squads";

  const isRouteActive = (prefixes: string[]) =>
    prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

  const triggerClass = (menu: MegaMenuType, prefixes: string[]) => {
    const isMenuOpen = activeMenu === menu;
    const isCurrent = isRouteActive(prefixes);
    return `inline-flex items-center gap-1 px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
      isMenuOpen || isCurrent
        ? "text-[#002884] bg-[#eef4ff]"
        : "text-slate-700 hover:text-[#002884] hover:bg-slate-50"
    }`;
  };

  const navLinkClass = (href: string) => {
    const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
    return `inline-flex items-center gap-1 px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
      isActive
        ? "text-[#0062e6] bg-[#eef4ff]"
        : "text-slate-700 hover:text-[#002884] hover:bg-slate-50"
    }`;
  };

  const closeAllMenus = () => {
    setActiveMenu(null);
    setMobileOpenPath(null);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_6px_30px_rgba(0,40,132,0.08)] border-b border-slate-200/80"
          : "bg-white border-b border-slate-100"
      }`}
    >
      {/* Top Announcement Strip (Desktop & Laptop) */}
      <div
        className="hidden md:block bg-[#060e24] text-slate-200 text-xs border-b border-white/10"
        onMouseEnter={() => setActiveMenu(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#ff5e00]/20 text-[#ffb000] px-2.5 py-0.5 font-semibold">
              <Sparkles className="h-3 w-3" /> {siteSettings?.name || "Capital Soft BD"}
            </span>
            <span className="text-slate-300">{announcementText}</span>
          </div>
          <div className="flex items-center gap-5 text-slate-300">
            <a
              href={`mailto:${announcementEmail}`}
              className="hover:text-white transition-colors"
            >
              {announcementEmail}
            </a>
            <Link
              href="/contact"
              className="text-[#00a6ff] hover:text-[#ffa800] font-semibold transition-colors inline-flex items-center gap-1"
            >
              <PhoneCall className="h-3 w-3" /> Book Free Architecture Call
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar + Mega Menu Hover Zone */}
      <div className="relative" onMouseLeave={() => setActiveMenu(null)}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-[74px] items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link
              href="/"
              onMouseEnter={() => setActiveMenu(null)}
              onClick={closeAllMenus}
              className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0062e6] rounded-lg py-1"
              aria-label="Capital Soft BD Home"
            >
              <Image
                src="/images/capital-soft-bd-logo.png"
                alt="Capital Soft BD Logo"
                width={210}
                height={62}
                priority
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </Link>

            {/* Desktop / Laptop Navigation */}
            <nav className="hidden lg:flex items-center h-full gap-1" aria-label="Main Navigation">
              {/* 1. Services */}
              <div
                className="h-full flex items-center"
                onMouseEnter={() => setActiveMenu("services")}
              >
                <Link
                  href="/services"
                  onClick={closeAllMenus}
                  className={triggerClass("services", ["/services"])}
                  aria-expanded={activeMenu === "services"}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      activeMenu === "services" ? "rotate-180 text-[#ff5e00]" : ""
                    }`}
                  />
                </Link>
              </div>

              {/* 2. Industries */}
              <div
                className="h-full flex items-center"
                onMouseEnter={() => setActiveMenu("industries")}
              >
                <Link
                  href="/industries"
                  onClick={closeAllMenus}
                  className={triggerClass("industries", ["/industries"])}
                  aria-expanded={activeMenu === "industries"}
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      activeMenu === "industries" ? "rotate-180 text-[#ff5e00]" : ""
                    }`}
                  />
                </Link>
              </div>

              {/* 3. Products */}
              <div
                className="h-full flex items-center"
                onMouseEnter={() => setActiveMenu("products")}
              >
                <Link
                  href="/products"
                  onClick={closeAllMenus}
                  className={triggerClass("products", ["/products"])}
                  aria-expanded={activeMenu === "products"}
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      activeMenu === "products" ? "rotate-180 text-[#ff5e00]" : ""
                    }`}
                  />
                </Link>
              </div>

              {/* 4. Resources */}
              <div
                className="h-full flex items-center"
                onMouseEnter={() => setActiveMenu("resources")}
              >
                <Link
                  href="/about"
                  onClick={closeAllMenus}
                  className={triggerClass("resources", ["/about", "/case-studies", "/insights"])}
                  aria-expanded={activeMenu === "resources"}
                >
                  <span>Resources</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      activeMenu === "resources" ? "rotate-180 text-[#ff5e00]" : ""
                    }`}
                  />
                </Link>
              </div>

              {/* 5. Technologies */}
              <div
                className="h-full flex items-center"
                onMouseEnter={() => setActiveMenu(null)}
              >
                <Link
                  href="/technologies"
                  onClick={closeAllMenus}
                  className={navLinkClass("/technologies")}
                >
                  Technologies
                </Link>
              </div>
            </nav>

            {/* Right Action CTA + Mobile Hamburger */}
            <div
              className="flex items-center gap-2.5 sm:gap-3"
              onMouseEnter={() => setActiveMenu(null)}
            >
              <Link
                href="/contact"
                onClick={closeAllMenus}
                className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-4 lg:px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(0,98,230,0.28)] hover:shadow-[0_10px_25px_rgba(255,94,0,0.32)] hover:brightness-110 transition-all"
              >
                <span>Schedule a Call</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={() =>
                  setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
                }
                className="lg:hidden inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-700 hover:bg-slate-100 hover:text-[#002884] transition-colors min-h-[44px] min-w-[44px]"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Mega Menu: 1. Services */}
        {activeMenu === "services" && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white border-t border-slate-100 border-b border-slate-200 shadow-[0_24px_60px_rgba(6,14,36,0.14)]">
            <div className="max-w-7xl mx-auto grid grid-cols-12">
              <div className="col-span-4 bg-[#f5f8ff] border-r border-[#e2eaf6] px-8 py-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#0b1528]">
                    Collaboration Models
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    AI-powered dev for 10X faster software delivery.
                  </p>
                  <ul className="mt-5 space-y-2">
                    {SERVICE_COLLABORATION_MODELS.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={closeAllMenus}
                          className="block text-[13.5px] font-medium text-slate-700 hover:text-[#0062e6] transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {featuredCaseStudies[0] && (
                  <div className="mt-6 pt-5 border-t border-[#dce6f7]">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#060e24] px-2.5 py-1 text-[11px] font-bold text-white">
                      <Sparkles className="h-3 w-3 text-[#ffa800]" /> Solution Partner
                    </span>
                    <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                      {featuredCaseStudies[0].title}
                    </p>
                    <Link
                      href={`/case-studies/${featuredCaseStudies[0].slug}`}
                      onClick={closeAllMenus}
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#0062e6] hover:text-[#ff5e00] transition-colors"
                    >
                      Read case study <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                )}
              </div>

              <div className="col-span-8 bg-white px-9 py-8 flex flex-col justify-between">
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-8">
                    <SectionBulletTitle title="Top Services" />
                    <div className="grid grid-cols-2 gap-x-8">
                      <MegaMenuLinksList
                        items={servicesColumns.topServicesCol1}
                        onNavigate={closeAllMenus}
                      />
                      <MegaMenuLinksList
                        items={servicesColumns.topServicesCol2}
                        onNavigate={closeAllMenus}
                      />
                    </div>
                  </div>

                  <div className="col-span-4">
                    <SectionBulletTitle title="Enterprise Focused" />
                    <MegaMenuLinksList
                      items={servicesColumns.enterpriseFocused}
                      onNavigate={closeAllMenus}
                    />
                  </div>
                </div>

                <div className="mt-7 pt-4 border-t border-slate-100">
                  <Link
                    href="/services"
                    onClick={closeAllMenus}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0b1528] hover:text-[#0062e6] transition-colors"
                  >
                    <span>All Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Mega Menu: 2. Industries */}
        {activeMenu === "industries" && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white border-t border-slate-100 border-b border-slate-200 shadow-[0_24px_60px_rgba(6,14,36,0.14)]">
            <div className="max-w-7xl mx-auto grid grid-cols-12">
              <div className="col-span-4 bg-[#f5f8ff] border-r border-[#e2eaf6] px-8 py-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#0b1528]">Industries</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    We&apos;ve delivered 250+ projects across 14+ global markets. Experience in your industry? We have it.
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#0b1528]">
                      Recommended Case Study
                    </span>
                    <Link
                      href="/case-studies"
                      onClick={closeAllMenus}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0062e6] hover:text-[#ff5e00]"
                    >
                      View All <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                  <div className="space-y-2.5">
                    {featuredCaseStudies.slice(0, 2).map((cs) => (
                      <Link
                        key={cs.slug}
                        href={`/case-studies/${cs.slug}`}
                        onClick={closeAllMenus}
                        className="block rounded-xl bg-white border border-[#e2eaf6] p-3 hover:border-[#0062e6]/40 transition-colors"
                      >
                        <p className="text-xs font-bold text-[#0b1528] line-clamp-1">
                          {cs.title}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-500 line-clamp-2">
                          {cs.summary}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-span-8 bg-white px-9 py-8 flex flex-col justify-between">
                <div>
                  <SectionBulletTitle title="Industries" />
                  <div className="grid grid-cols-2 gap-x-12 max-w-xl">
                    <MegaMenuLinksList
                      items={industriesColumns.col1}
                      onNavigate={closeAllMenus}
                    />
                    <MegaMenuLinksList
                      items={industriesColumns.col2}
                      onNavigate={closeAllMenus}
                    />
                  </div>
                </div>

                <div className="mt-7 pt-4 border-t border-slate-100">
                  <Link
                    href="/industries"
                    onClick={closeAllMenus}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0b1528] hover:text-[#0062e6] transition-colors"
                  >
                    <span>All Industries</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Mega Menu: 3. Products */}
        {activeMenu === "products" && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white border-t border-slate-100 border-b border-slate-200 shadow-[0_24px_60px_rgba(6,14,36,0.14)]">
            <div className="max-w-7xl mx-auto grid grid-cols-12">
              <div className="col-span-4 bg-[#f5f8ff] border-r border-[#e2eaf6] px-8 py-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#0b1528]">Products</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    Capital Soft BD delivers tailored digital solutions across fintech, healthcare, e-commerce, and more, empowering industries with innovation and expertise.
                  </p>
                </div>

                {featuredTestimonial && (
                  <div className="mt-6 pt-5 border-t border-[#dce6f7]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-[#0b1528]">Testimonials</span>
                      <Link
                        href="/#testimonials"
                        onClick={closeAllMenus}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0062e6] hover:text-[#ff5e00]"
                      >
                        View All <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                    <div className="flex items-center gap-0.5 text-[#ffa800] mb-2">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      &ldquo;{featuredTestimonial.quote}&rdquo;
                    </p>
                    <p className="mt-2.5 text-xs font-bold text-[#0b1528]">
                      {featuredTestimonial.author}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {featuredTestimonial.role}, {featuredTestimonial.company}
                    </p>
                  </div>
                )}
              </div>

              <div className="col-span-8 bg-white px-9 py-8 flex flex-col justify-between">
                <div className="grid grid-cols-3 gap-x-8">
                  <div>
                    <SectionBulletTitle title="Fintech" />
                    <MegaMenuLinksList
                      items={productsColumns.fintech}
                      onNavigate={closeAllMenus}
                    />
                  </div>

                  <div>
                    <SectionBulletTitle title="Healthcare" />
                    <MegaMenuLinksList
                      items={productsColumns.healthcare}
                      onNavigate={closeAllMenus}
                    />
                    <div className="mt-6">
                      <SectionBulletTitle title="LMS" />
                      <MegaMenuLinksList
                        items={productsColumns.lms}
                        onNavigate={closeAllMenus}
                      />
                    </div>
                  </div>

                  <div>
                    <SectionBulletTitle title="AI Solution" />
                    <MegaMenuLinksList
                      items={productsColumns.aiSolution}
                      onNavigate={closeAllMenus}
                    />
                    <div className="mt-6">
                      <SectionBulletTitle title="Cyber Security" />
                      <MegaMenuLinksList
                        items={productsColumns.cyberSecurity}
                        onNavigate={closeAllMenus}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-4 border-t border-slate-100">
                  <Link
                    href="/products"
                    onClick={closeAllMenus}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0b1528] hover:text-[#0062e6] transition-colors"
                  >
                    <span>All Products</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Mega Menu: 4. Resources */}
        {activeMenu === "resources" && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white border-t border-slate-100 border-b border-slate-200 shadow-[0_24px_60px_rgba(6,14,36,0.14)]">
            <div className="max-w-7xl mx-auto grid grid-cols-12">
              <div className="col-span-4 bg-[#f5f8ff] border-r border-[#e2eaf6] px-8 py-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#0b1528]">
                    About Capital Soft BD
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    Founded in 2021, we are a global software engineering company powering digital transformation across industries.
                  </p>
                </div>

                <div className="mt-6 rounded-2xl bg-white border border-[#e2eaf6] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0062e6] mb-1.5">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Engineering Highlights</span>
                  </div>
                  <p className="text-xs font-semibold text-[#0b1528] leading-snug">
                    Delivering 99.98% cloud uptime, SEO-first architectures, and dedicated engineering pods from Dhaka.
                  </p>
                  <Link
                    href="/about"
                    onClick={closeAllMenus}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0062e6] hover:text-[#ff5e00] transition-colors"
                  >
                    About Us <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              <div className="col-span-8 bg-white px-9 py-8 flex flex-col justify-between">
                <div className="grid grid-cols-2 gap-x-12 max-w-2xl">
                  <div>
                    <SectionBulletTitle title="Inside Capital Soft BD" />
                    <MegaMenuLinksList
                      items={HEADER_RESOURCES_MENU.insideCompany}
                      onNavigate={closeAllMenus}
                    />
                  </div>

                  <div>
                    <SectionBulletTitle title="Recognitions" />
                    <MegaMenuLinksList
                      items={HEADER_RESOURCES_MENU.recognitions}
                      onNavigate={closeAllMenus}
                    />
                  </div>
                </div>

                <div className="mt-7 pt-4 border-t border-slate-100 flex items-center gap-6">
                  <Link
                    href="/case-studies"
                    onClick={closeAllMenus}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0b1528] hover:text-[#0062e6] transition-colors"
                  >
                    <span>Case Studies</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/insights"
                    onClick={closeAllMenus}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0062e6] hover:text-[#ff5e00] transition-colors"
                  >
                    <span>All Insights</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tablet & Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[calc(100vh-4rem)] overflow-y-auto shadow-xl">
          <div className="px-4 py-5 space-y-2">
            {/* 1. Services Accordion */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/60">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion((prev) => (prev === "services" ? null : "services"))
                }
                className="w-full flex items-center justify-between px-4 py-3 text-left text-sm font-bold text-slate-800 min-h-[44px]"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === "services" ? "rotate-180 text-[#ff5e00]" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "services" && (
                <div className="px-3 pb-3 space-y-1">
                  <Link
                    href="/services"
                    onClick={closeAllMenus}
                    className="block rounded-lg px-3 py-2 text-xs font-bold text-[#0062e6] bg-[#eef4ff]"
                  >
                    All Services →
                  </Link>
                  {[
                    ...servicesColumns.topServicesCol1,
                    ...servicesColumns.topServicesCol2,
                    ...servicesColumns.enterpriseFocused,
                  ].map((s) => (
                    <Link
                      key={s.label}
                      href={s.href}
                      onClick={closeAllMenus}
                      className="block rounded-lg px-3 py-1.5 text-sm text-slate-700 hover:bg-white"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 2. Industries Accordion */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/60">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion((prev) => (prev === "industries" ? null : "industries"))
                }
                className="w-full flex items-center justify-between px-4 py-3 text-left text-sm font-bold text-slate-800 min-h-[44px]"
              >
                <span>Industries</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === "industries" ? "rotate-180 text-[#ff5e00]" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "industries" && (
                <div className="px-3 pb-3 space-y-1">
                  <Link
                    href="/industries"
                    onClick={closeAllMenus}
                    className="block rounded-lg px-3 py-2 text-xs font-bold text-[#0062e6] bg-[#eef4ff]"
                  >
                    All Industries →
                  </Link>
                  {[...industriesColumns.col1, ...industriesColumns.col2].map((ind) => (
                    <Link
                      key={ind.label}
                      href={ind.href}
                      onClick={closeAllMenus}
                      className="block rounded-lg px-3 py-1.5 text-sm text-slate-700 hover:bg-white"
                    >
                      {ind.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Products Accordion */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/60">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion((prev) => (prev === "products" ? null : "products"))
                }
                className="w-full flex items-center justify-between px-4 py-3 text-left text-sm font-bold text-slate-800 min-h-[44px]"
              >
                <span>Products</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === "products" ? "rotate-180 text-[#ff5e00]" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "products" && (
                <div className="px-3 pb-3 space-y-1">
                  <Link
                    href="/products"
                    onClick={closeAllMenus}
                    className="block rounded-lg px-3 py-2 text-xs font-bold text-[#0062e6] bg-[#eef4ff]"
                  >
                    All Products →
                  </Link>
                  {[
                    ...productsColumns.fintech,
                    ...productsColumns.healthcare,
                    ...productsColumns.lms,
                    ...productsColumns.aiSolution,
                    ...productsColumns.cyberSecurity,
                  ].map((prod) => (
                    <Link
                      key={prod.label}
                      href={prod.href}
                      onClick={closeAllMenus}
                      className="block rounded-lg px-3 py-1.5 text-sm text-slate-700 hover:bg-white"
                    >
                      {prod.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 4. Resources Accordion */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/60">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion((prev) => (prev === "resources" ? null : "resources"))
                }
                className="w-full flex items-center justify-between px-4 py-3 text-left text-sm font-bold text-slate-800 min-h-[44px]"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === "resources" ? "rotate-180 text-[#ff5e00]" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "resources" && (
                <div className="px-3 pb-3 space-y-1">
                  {[
                    ...HEADER_RESOURCES_MENU.insideCompany,
                    ...HEADER_RESOURCES_MENU.recognitions,
                  ].map((res) => (
                    <Link
                      key={res.label}
                      href={res.href}
                      onClick={closeAllMenus}
                      className="block rounded-lg px-3 py-1.5 text-sm text-slate-700 hover:bg-white"
                    >
                      {res.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 5. Technologies */}
            <Link
              href="/technologies"
              onClick={closeAllMenus}
              className="block rounded-xl px-4 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50"
            >
              Technologies
            </Link>

            <div className="pt-3 border-t border-slate-100">
              <Link
                href="/contact"
                onClick={closeAllMenus}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3.5 text-sm font-semibold text-white shadow-md"
              >
                <span>Schedule a Free Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
