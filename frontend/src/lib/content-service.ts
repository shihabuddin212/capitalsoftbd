import { revalidatePath } from "next/cache";
import { getDb } from "@/lib/db";
import {
  SERVICES,
  SPECIALIZED_SERVICES,
  INDUSTRIES,
  ADDITIONAL_INDUSTRIES,
  PRODUCTS_CATALOG,
  CASE_STUDIES,
  INSIGHTS,
  TESTIMONIALS,
  type ServiceItem,
  type SpecializedServiceItem,
  type IndustryItem,
  type ProductItem,
  type CaseStudyItem,
  type InsightPost,
  type TestimonialItem,
} from "@/data/site-data";
import { SITE_CONFIG } from "@/lib/seo";

export interface SiteSettingsData {
  name: string;
  legalName: string;
  tagline: string;
  announcementText: string;
  email: string;
  salesEmail: string;
  phone: string;
  whatsappUrl: string;
  location: string;
  linkedinUrl: string;
  twitterUrl: string;
  youtubeUrl: string;
  facebookUrl: string;
}

export interface DbServiceItem extends ServiceItem {
  dbId: number;
  sortOrder: number;
  isPublished: boolean;
}

export interface DbSpecializedServiceItem extends SpecializedServiceItem {
  dbId: number;
  sortOrder: number;
}

export interface DbIndustryItem extends IndustryItem {
  dbId: number;
  isFeatured: boolean;
  sortOrder: number;
}

export interface DbProductItem extends ProductItem {
  dbId: number;
  sortOrder: number;
}

export interface DbCaseStudyItem extends CaseStudyItem {
  dbId: number;
  sortOrder: number;
}

export interface DbInsightPost extends InsightPost {
  dbId: number;
  status: "published" | "draft";
}

export interface DbTestimonialItem extends TestimonialItem {
  dbId: number;
  sortOrder: number;
}

export interface InquiryRecord {
  id: number;
  referenceId: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  engagement: string;
  budget: string;
  message: string;
  status: "new" | "in_review" | "contacted" | "archived";
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

function safeJson<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== "string") return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function revalidatePublicSite(extraPaths: string[] = []) {
  const basePaths = [
    "/",
    "/services",
    "/industries",
    "/products",
    "/case-studies",
    "/insights",
    "/about",
    "/technologies",
    "/contact",
    "/sitemap.xml",
    ...extraPaths,
  ];
  for (const p of basePaths) {
    try {
      revalidatePath(p);
    } catch {
      // ignore during standalone script execution
    }
  }
}

export function getSiteSettings(): SiteSettingsData {
  const defaults: SiteSettingsData = {
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    tagline: SITE_CONFIG.tagline,
    announcementText:
      "Engineering AI-Ready Software, Node.js Backends & Dedicated Tech Squads",
    email: SITE_CONFIG.email,
    salesEmail: SITE_CONFIG.salesEmail,
    phone: SITE_CONFIG.phone,
    whatsappUrl: SITE_CONFIG.whatsappUrl,
    location: SITE_CONFIG.location,
    linkedinUrl: SITE_CONFIG.socialLinks.linkedin,
    twitterUrl: SITE_CONFIG.socialLinks.twitter,
    youtubeUrl: SITE_CONFIG.socialLinks.youtube,
    facebookUrl: SITE_CONFIG.socialLinks.facebook,
  };

  try {
    const db = getDb();
    const row = db
      .prepare("SELECT value FROM site_settings WHERE key = 'site_config'")
      .get() as { value: string } | undefined;
    if (!row) return defaults;
    return { ...defaults, ...safeJson<Partial<SiteSettingsData>>(row.value, {}) };
  } catch {
    return defaults;
  }
}

export function updateSiteSettings(next: Partial<SiteSettingsData>): SiteSettingsData {
  const db = getDb();
  const current = getSiteSettings();
  const merged = { ...current, ...next };
  db.prepare(
    `INSERT INTO site_settings (key, value, updated_at)
     VALUES ('site_config', ?, datetime('now'))
     ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')`
  ).run(JSON.stringify(merged));
  revalidatePublicSite();
  return merged;
}

export function getServices(includeUnpublished = false): DbServiceItem[] {
  try {
    const db = getDb();
    const sql = includeUnpublished
      ? "SELECT * FROM services ORDER BY sort_order ASC, id ASC"
      : "SELECT * FROM services WHERE is_published = 1 ORDER BY sort_order ASC, id ASC";
    const rows = db.prepare(sql).all() as Array<Record<string, unknown>>;
    return rows.map((r) => ({
      dbId: Number(r.id),
      slug: String(r.slug),
      title: String(r.title),
      shortTitle: String(r.short_title),
      category: String(r.category) as ServiceItem["category"],
      accent: (String(r.accent) === "orange" ? "orange" : "blue") as "blue" | "orange",
      iconName: String(r.icon_name) as ServiceItem["iconName"],
      summary: String(r.summary),
      heroPitch: String(r.hero_pitch),
      deliverables: safeJson<string[]>(r.deliverables_json, []),
      technologies: safeJson<string[]>(r.technologies_json, []),
      outcomes: safeJson<ServiceItem["outcomes"]>(r.outcomes_json, []),
      faqs: safeJson<ServiceItem["faqs"]>(r.faqs_json, []),
      sortOrder: Number(r.sort_order ?? 0),
      isPublished: Number(r.is_published ?? 1) === 1,
    }));
  } catch {
    return SERVICES.map((s, idx) => ({
      ...s,
      dbId: idx + 1,
      sortOrder: idx + 1,
      isPublished: true,
    }));
  }
}

export function getServiceBySlug(slug: string): DbServiceItem | null {
  const all = getServices(false);
  return all.find((s) => s.slug === slug) ?? null;
}

export function getSpecializedServices(): DbSpecializedServiceItem[] {
  try {
    const db = getDb();
    const rows = db
      .prepare("SELECT * FROM specialized_services ORDER BY sort_order ASC, id ASC")
      .all() as Array<Record<string, unknown>>;
    return rows.map((r) => ({
      dbId: Number(r.id),
      id: String(r.slug),
      name: String(r.name),
      category:
        String(r.category) === "Enterprise Focused"
          ? "Enterprise Focused"
          : "Top Services",
      summary: String(r.summary),
      href: String(r.href),
      sortOrder: Number(r.sort_order ?? 0),
    }));
  } catch {
    return SPECIALIZED_SERVICES.map((s, idx) => ({
      ...s,
      dbId: idx + 1,
      sortOrder: idx + 1,
    }));
  }
}

export function getIndustries(featuredOnly = false): DbIndustryItem[] {
  try {
    const db = getDb();
    const sql = featuredOnly
      ? "SELECT * FROM industries WHERE is_featured = 1 ORDER BY sort_order ASC, id ASC"
      : "SELECT * FROM industries ORDER BY sort_order ASC, id ASC";
    const rows = db.prepare(sql).all() as Array<Record<string, unknown>>;
    return rows.map((r) => ({
      dbId: Number(r.id),
      id: String(r.slug),
      name: String(r.name),
      tagline: String(r.tagline),
      description: String(r.description),
      solutions: safeJson<string[]>(r.solutions_json, []),
      impactMetric: String(r.impact_metric ?? ""),
      iconName: String(r.icon_name) as IndustryItem["iconName"],
      isFeatured: Number(r.is_featured ?? 1) === 1,
      sortOrder: Number(r.sort_order ?? 0),
    }));
  } catch {
    const list = featuredOnly ? INDUSTRIES : [...INDUSTRIES, ...ADDITIONAL_INDUSTRIES];
    return list.map((ind, idx) => ({
      ...ind,
      dbId: idx + 1,
      isFeatured: idx < INDUSTRIES.length,
      sortOrder: idx + 1,
    }));
  }
}

export function getProducts(): DbProductItem[] {
  try {
    const db = getDb();
    const rows = db
      .prepare("SELECT * FROM products ORDER BY sort_order ASC, id ASC")
      .all() as Array<Record<string, unknown>>;
    return rows.map((r) => ({
      dbId: Number(r.id),
      id: String(r.slug),
      name: String(r.name),
      category: String(r.category) as ProductItem["category"],
      tagline: String(r.tagline),
      description: String(r.description),
      highlights: safeJson<string[]>(r.highlights_json, []),
      accent: (String(r.accent) === "orange" ? "orange" : "blue") as "blue" | "orange",
      sortOrder: Number(r.sort_order ?? 0),
    }));
  } catch {
    return PRODUCTS_CATALOG.map((p, idx) => ({
      ...p,
      dbId: idx + 1,
      sortOrder: idx + 1,
    }));
  }
}

export function getCaseStudies(): DbCaseStudyItem[] {
  try {
    const db = getDb();
    const rows = db
      .prepare("SELECT * FROM case_studies ORDER BY sort_order ASC, id ASC")
      .all() as Array<Record<string, unknown>>;
    return rows.map((r) => ({
      dbId: Number(r.id),
      slug: String(r.slug),
      title: String(r.title),
      clientRegion: String(r.client_region),
      industry: String(r.industry),
      duration: String(r.duration),
      summary: String(r.summary),
      challenge: String(r.challenge),
      solution: String(r.solution),
      results: safeJson<CaseStudyItem["results"]>(r.results_json, []),
      stack: safeJson<string[]>(r.stack_json, []),
      accent: (String(r.accent) === "orange" ? "orange" : "blue") as "blue" | "orange",
      sortOrder: Number(r.sort_order ?? 0),
    }));
  } catch {
    return CASE_STUDIES.map((cs, idx) => ({
      ...cs,
      dbId: idx + 1,
      sortOrder: idx + 1,
    }));
  }
}

export function getCaseStudyBySlug(slug: string): DbCaseStudyItem | null {
  return getCaseStudies().find((c) => c.slug === slug) ?? null;
}

export function getInsights(includeDrafts = false): DbInsightPost[] {
  try {
    const db = getDb();
    const sql = includeDrafts
      ? "SELECT * FROM insights ORDER BY published_at DESC, id DESC"
      : "SELECT * FROM insights WHERE status = 'published' ORDER BY published_at DESC, id DESC";
    const rows = db.prepare(sql).all() as Array<Record<string, unknown>>;
    return rows.map((r) => ({
      dbId: Number(r.id),
      slug: String(r.slug),
      title: String(r.title),
      category: String(r.category),
      readTime: String(r.read_time),
      publishedAt: String(r.published_at),
      excerpt: String(r.excerpt),
      author: String(r.author),
      authorRole: String(r.author_role),
      content: safeJson<string[]>(r.content_json, []),
      status: String(r.status) === "draft" ? "draft" : "published",
    }));
  } catch {
    return INSIGHTS.map((post, idx) => ({
      ...post,
      dbId: idx + 1,
      status: "published" as const,
    }));
  }
}

export function getInsightBySlug(slug: string): DbInsightPost | null {
  return getInsights(false).find((p) => p.slug === slug) ?? null;
}

export function getTestimonials(): DbTestimonialItem[] {
  try {
    const db = getDb();
    const rows = db
      .prepare("SELECT * FROM testimonials ORDER BY sort_order ASC, id ASC")
      .all() as Array<Record<string, unknown>>;
    return rows.map((r) => ({
      dbId: Number(r.id),
      id: `t-${r.id}`,
      quote: String(r.quote),
      author: String(r.author),
      role: String(r.role),
      company: String(r.company),
      region: String(r.region),
      rating: Number(r.rating ?? 5),
      projectType: String(r.project_type ?? ""),
      sortOrder: Number(r.sort_order ?? 0),
    }));
  } catch {
    return TESTIMONIALS.map((t, idx) => ({
      ...t,
      dbId: idx + 1,
      sortOrder: idx + 1,
    }));
  }
}

export function getInquiries(): InquiryRecord[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM inquiries ORDER BY datetime(created_at) DESC, id DESC")
    .all() as Array<Record<string, unknown>>;
  return rows.map((r) => ({
    id: Number(r.id),
    referenceId: String(r.reference_id),
    name: String(r.name),
    email: String(r.email),
    company: String(r.company ?? ""),
    phone: String(r.phone ?? ""),
    service: String(r.service ?? ""),
    engagement: String(r.engagement ?? ""),
    budget: String(r.budget ?? ""),
    message: String(r.message),
    status: (String(r.status || "new") as InquiryRecord["status"]),
    adminNotes: String(r.admin_notes ?? ""),
    createdAt: String(r.created_at),
    updatedAt: String(r.updated_at),
  }));
}
