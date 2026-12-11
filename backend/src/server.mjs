import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { fileURLToPath } from "node:url";
import {
  getDb,
  getSessionSecret,
  getDbFileSizeBytes,
} from "./db.mjs";
import {
  hashPassword,
  verifyPassword,
  createSessionToken,
  verifySessionToken,
} from "./auth.mjs";
import { DEFAULT_SITE_CONFIG } from "./seed-data.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BACKEND_ROOT = path.resolve(__dirname, "..");

// Load .env if present
const envPath = path.join(BACKEND_ROOT, ".env");
if (fs.existsSync(envPath) && typeof process.loadEnvFile === "function") {
  try {
    process.loadEnvFile(envPath);
  } catch {
    // ignore invalid lines
  }
}

const PORT = Number(process.env.PORT || 4000);
const HOST = process.env.HOST || "127.0.0.1";

function safeJson(raw, fallback) {
  if (typeof raw !== "string") return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function slugify(input) {
  return String(input || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function sendJson(res, statusCode, data, extraHeaders = {}) {
  const payload = JSON.stringify(data);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    ...extraHeaders,
  });
  res.end(payload);
}

function applyCors(req, res) {
  const origin = req.headers.origin;
  const allowed = (process.env.CORS_ORIGIN || "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

  if (origin && (allowed.length === 0 || allowed.includes(origin) || allowed.includes("*"))) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
}

async function readBody(req) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > 5 * 1024 * 1024) {
      throw new Error("Payload too large");
    }
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    out[k] = decodeURIComponent(v);
  }
  return out;
}

function authenticateRequest(req) {
  const authHeader = req.headers.authorization || "";
  let token = "";
  if (authHeader.startsWith("Bearer ")) {
    token = authHeader.slice(7).trim();
  } else {
    const cookies = parseCookies(req.headers.cookie);
    token = cookies.csbd_admin_session || "";
  }
  return verifySessionToken(token, getSessionSecret());
}

// Query helpers
function getSiteSettings(db) {
  const row = db.prepare("SELECT value FROM site_settings WHERE key = 'site_config'").get();
  if (!row) return DEFAULT_SITE_CONFIG;
  return { ...DEFAULT_SITE_CONFIG, ...safeJson(row.value, {}) };
}

function mapServices(db, includeUnpublished) {
  const sql = includeUnpublished
    ? "SELECT * FROM services ORDER BY sort_order ASC, id ASC"
    : "SELECT * FROM services WHERE is_published = 1 ORDER BY sort_order ASC, id ASC";
  return db.prepare(sql).all().map((r) => ({
    dbId: Number(r.id),
    slug: String(r.slug),
    title: String(r.title),
    shortTitle: String(r.short_title),
    category: String(r.category),
    accent: String(r.accent) === "orange" ? "orange" : "blue",
    iconName: String(r.icon_name),
    summary: String(r.summary),
    heroPitch: String(r.hero_pitch),
    deliverables: safeJson(r.deliverables_json, []),
    technologies: safeJson(r.technologies_json, []),
    outcomes: safeJson(r.outcomes_json, []),
    faqs: safeJson(r.faqs_json, []),
    sortOrder: Number(r.sort_order ?? 0),
    isPublished: Number(r.is_published ?? 1) === 1,
  }));
}

function mapSpecializedServices(db) {
  return db
    .prepare("SELECT * FROM specialized_services ORDER BY sort_order ASC, id ASC")
    .all()
    .map((r) => ({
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
}

function mapIndustries(db) {
  return db
    .prepare("SELECT * FROM industries ORDER BY sort_order ASC, id ASC")
    .all()
    .map((r) => ({
      dbId: Number(r.id),
      id: String(r.slug),
      name: String(r.name),
      tagline: String(r.tagline),
      description: String(r.description),
      solutions: safeJson(r.solutions_json, []),
      impactMetric: String(r.impact_metric ?? ""),
      iconName: String(r.icon_name),
      isFeatured: Number(r.is_featured ?? 1) === 1,
      sortOrder: Number(r.sort_order ?? 0),
    }));
}

function mapProducts(db) {
  return db
    .prepare("SELECT * FROM products ORDER BY sort_order ASC, id ASC")
    .all()
    .map((r) => ({
      dbId: Number(r.id),
      id: String(r.slug),
      name: String(r.name),
      category: String(r.category),
      tagline: String(r.tagline),
      description: String(r.description),
      highlights: safeJson(r.highlights_json, []),
      accent: String(r.accent) === "orange" ? "orange" : "blue",
      sortOrder: Number(r.sort_order ?? 0),
    }));
}

function mapCaseStudies(db) {
  return db
    .prepare("SELECT * FROM case_studies ORDER BY sort_order ASC, id ASC")
    .all()
    .map((r) => ({
      dbId: Number(r.id),
      slug: String(r.slug),
      title: String(r.title),
      clientRegion: String(r.client_region),
      industry: String(r.industry),
      duration: String(r.duration),
      summary: String(r.summary),
      challenge: String(r.challenge),
      solution: String(r.solution),
      results: safeJson(r.results_json, []),
      stack: safeJson(r.stack_json, []),
      accent: String(r.accent) === "orange" ? "orange" : "blue",
      sortOrder: Number(r.sort_order ?? 0),
    }));
}

function mapInsights(db, includeDrafts) {
  const sql = includeDrafts
    ? "SELECT * FROM insights ORDER BY published_at DESC, id DESC"
    : "SELECT * FROM insights WHERE status = 'published' ORDER BY published_at DESC, id DESC";
  return db.prepare(sql).all().map((r) => ({
    dbId: Number(r.id),
    slug: String(r.slug),
    title: String(r.title),
    category: String(r.category),
    readTime: String(r.read_time),
    publishedAt: String(r.published_at),
    excerpt: String(r.excerpt),
    author: String(r.author),
    authorRole: String(r.author_role),
    content: safeJson(r.content_json, []),
    status: String(r.status) === "draft" ? "draft" : "published",
  }));
}

function mapTestimonials(db) {
  return db
    .prepare("SELECT * FROM testimonials ORDER BY sort_order ASC, id ASC")
    .all()
    .map((r) => ({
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
}

function mapInquiries(db) {
  return db
    .prepare("SELECT * FROM inquiries ORDER BY datetime(created_at) DESC, id DESC")
    .all()
    .map((r) => ({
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
      status: String(r.status || "new"),
      adminNotes: String(r.admin_notes ?? ""),
      createdAt: String(r.created_at),
      updatedAt: String(r.updated_at),
    }));
}

export function createApiServer() {
  const db = getDb();

  return http.createServer(async (req, res) => {
    applyCors(req, res);

    if (req.method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }

    const parsedUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    const pathname = parsedUrl.pathname;
    const method = req.method || "GET";

    try {
      // 1. Health
      if (method === "GET" && pathname === "/api/health") {
        const count = (t) => db.prepare(`SELECT COUNT(*) AS c FROM ${t}`).get().c;
        return sendJson(res, 200, {
          status: "ok",
          service: "capital-soft-bd-backend",
          database: "sqlite-connected",
          dbSizeBytes: getDbFileSizeBytes(),
          counts: {
            services: count("services"),
            products: count("products"),
            industries: count("industries"),
            caseStudies: count("case_studies"),
            insights: count("insights"),
            inquiries: count("inquiries"),
          },
          timestamp: new Date().toISOString(),
        });
      }

      // 2. Public Content API
      if (method === "GET" && pathname === "/api/content") {
        return sendJson(res, 200, {
          siteSettings: getSiteSettings(db),
          services: mapServices(db, false),
          specializedServices: mapSpecializedServices(db),
          industries: mapIndustries(db),
          products: mapProducts(db),
          caseStudies: mapCaseStudies(db),
          insights: mapInsights(db, false),
          testimonials: mapTestimonials(db),
        });
      }

      // 3. Public Contact Submission
      if (method === "POST" && pathname === "/api/contact") {
        const body = await readBody(req);
        const name = String(body?.name ?? "").trim();
        const email = String(body?.email ?? "").trim();
        const company = String(body?.company ?? "").trim();
        const phone = String(body?.phone ?? "").trim();
        const service = String(body?.service ?? "").trim();
        const engagement = String(body?.engagement ?? "").trim();
        const budget = String(body?.budget ?? "").trim();
        const message = String(body?.message ?? "").trim();

        if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
          return sendJson(res, 400, {
            error: "Please provide a valid name, email address, and project summary.",
          });
        }

        const referenceId = `CSBD-${Date.now().toString(36).toUpperCase()}`;
        db.prepare(
          `INSERT INTO inquiries (
            reference_id, name, email, company, phone, service, engagement, budget, message, status
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`
        ).run(referenceId, name, email, company, phone, service, engagement, budget, message);

        const settings = getSiteSettings(db);
        return sendJson(res, 201, {
          ok: true,
          referenceId,
          message: `Thank you! Your brief is saved and a ${settings.name} solutions architect will respond within 1 business day.`,
        });
      }

      // 4. Public Newsletter Subscription
      if (method === "POST" && pathname === "/api/newsletter") {
        const body = await readBody(req);
        const email = String(body?.email ?? "").trim().toLowerCase();
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return sendJson(res, 400, { error: "Valid email required." });
        }
        db.prepare("INSERT OR IGNORE INTO newsletter_subscribers (email) VALUES (?)").run(email);
        return sendJson(res, 200, { ok: true, email });
      }

      // 5. Auth Login
      if (method === "POST" && pathname === "/api/auth/login") {
        const body = await readBody(req);
        const username = String(body?.username ?? "").trim();
        const password = String(body?.password ?? "");

        if (!username || !password) {
          return sendJson(res, 400, { error: "Username and password are required." });
        }

        const user = db
          .prepare("SELECT id, username, password_hash, role FROM admin_users WHERE username = ?")
          .get(username);

        if (!user || !verifyPassword(password, user.password_hash)) {
          return sendJson(res, 401, {
            error: "Invalid credentials. Please check your User ID and Password.",
          });
        }

        const token = createSessionToken(
          { userId: user.id, username: user.username, role: user.role },
          getSessionSecret()
        );

        return sendJson(res, 200, {
          ok: true,
          token,
          user: { id: user.id, username: user.username, role: user.role },
        });
      }

      // 6. Auth Verify
      if (method === "GET" && pathname === "/api/auth/session") {
        const session = authenticateRequest(req);
        if (!session) {
          return sendJson(res, 401, { authenticated: false, user: null });
        }
        return sendJson(res, 200, {
          authenticated: true,
          user: { id: session.userId, username: session.username, role: session.role },
        });
      }

      // Guard all /api/admin/* endpoints
      if (pathname.startsWith("/api/admin/")) {
        const session = authenticateRequest(req);
        if (!session) {
          return sendJson(res, 401, { error: "Unauthorized. Please sign in." });
        }

        // Overview
        if (method === "GET" && pathname === "/api/admin/overview") {
          const count = (t, w = "") =>
            db.prepare(`SELECT COUNT(*) AS c FROM ${t} ${w}`).get().c;
          return sendJson(res, 200, {
            stats: {
              inquiriesTotal: count("inquiries"),
              inquiriesNew: count("inquiries", "WHERE status = 'new'"),
              servicesTotal: count("services"),
              specializedServicesTotal: count("specialized_services"),
              productsTotal: count("products"),
              industriesTotal: count("industries"),
              caseStudiesTotal: count("case_studies"),
              insightsTotal: count("insights"),
              insightsPublished: count("insights", "WHERE status = 'published'"),
              testimonialsTotal: count("testimonials"),
              subscribersTotal: count("newsletter_subscribers"),
            },
            recentInquiries: mapInquiries(db).slice(0, 6),
            system: {
              nodeVersion: process.version,
              dbSizeBytes: getDbFileSizeBytes(),
              environment: process.env.NODE_ENV || "development",
            },
          });
        }

        // Inquiries
        if (method === "GET" && pathname === "/api/admin/inquiries") {
          return sendJson(res, 200, { items: mapInquiries(db) });
        }
        const inqMatch = pathname.match(/^\/api\/admin\/inquiries\/(\d+)$/);
        if (inqMatch) {
          const id = Number(inqMatch[1]);
          if (method === "PATCH") {
            const body = await readBody(req);
            const existing = db.prepare("SELECT id, status, admin_notes FROM inquiries WHERE id = ?").get(id);
            if (!existing) return sendJson(res, 404, { error: "Inquiry not found." });
            const allowed = new Set(["new", "in_review", "contacted", "archived"]);
            const status = body?.status ? String(body.status).trim() : existing.status;
            if (!allowed.has(status)) return sendJson(res, 400, { error: "Invalid status." });
            const notes = body?.adminNotes !== undefined ? String(body.adminNotes) : existing.admin_notes;
            db.prepare("UPDATE inquiries SET status = ?, admin_notes = ?, updated_at = datetime('now') WHERE id = ?").run(status, notes, id);
            return sendJson(res, 200, { ok: true });
          }
          if (method === "DELETE") {
            const r = db.prepare("DELETE FROM inquiries WHERE id = ?").run(id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Inquiry not found." });
            return sendJson(res, 200, { ok: true });
          }
        }

        // Services
        if (pathname === "/api/admin/services") {
          if (method === "GET") return sendJson(res, 200, { items: mapServices(db, true) });
          if (method === "POST") {
            const b = await readBody(req);
            const title = String(b?.title ?? "").trim();
            const slug = slugify(b?.slug ?? title);
            const summary = String(b?.summary ?? "").trim();
            if (!title || !slug || !summary) return sendJson(res, 400, { error: "Title, slug, and summary are required." });
            const info = db.prepare(`INSERT INTO services (slug, title, short_title, category, accent, icon_name, summary, hero_pitch, deliverables_json, technologies_json, outcomes_json, faqs_json, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
              .run(slug, title, String(b?.shortTitle ?? title).trim(), String(b?.category ?? "Engineering"), b?.accent === "orange" ? "orange" : "blue", String(b?.iconName ?? "Code2"), summary, String(b?.heroPitch ?? summary).trim(), JSON.stringify(b?.deliverables ?? []), JSON.stringify(b?.technologies ?? []), JSON.stringify(b?.outcomes ?? []), JSON.stringify(b?.faqs ?? []), Number(b?.sortOrder ?? 10), b?.isPublished === false ? 0 : 1);
            return sendJson(res, 201, { ok: true, id: Number(info.lastInsertRowid), slug });
          }
        }
        const svcMatch = pathname.match(/^\/api\/admin\/services\/(\d+)$/);
        if (svcMatch) {
          const id = Number(svcMatch[1]);
          if (method === "PUT") {
            const b = await readBody(req);
            const title = String(b?.title ?? "").trim();
            const slug = slugify(b?.slug ?? title);
            const summary = String(b?.summary ?? "").trim();
            if (!title || !slug || !summary) return sendJson(res, 400, { error: "Title, slug, and summary are required." });
            const r = db.prepare(`UPDATE services SET slug=?, title=?, short_title=?, category=?, accent=?, icon_name=?, summary=?, hero_pitch=?, deliverables_json=?, technologies_json=?, outcomes_json=?, faqs_json=?, sort_order=?, is_published=?, updated_at=datetime('now') WHERE id=?`)
              .run(slug, title, String(b?.shortTitle ?? title).trim(), String(b?.category ?? "Engineering"), b?.accent === "orange" ? "orange" : "blue", String(b?.iconName ?? "Code2"), summary, String(b?.heroPitch ?? summary).trim(), JSON.stringify(b?.deliverables ?? []), JSON.stringify(b?.technologies ?? []), JSON.stringify(b?.outcomes ?? []), JSON.stringify(b?.faqs ?? []), Number(b?.sortOrder ?? 10), b?.isPublished === false ? 0 : 1, id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Service not found." });
            return sendJson(res, 200, { ok: true });
          }
          if (method === "DELETE") {
            const r = db.prepare("DELETE FROM services WHERE id = ?").run(id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Service not found." });
            return sendJson(res, 200, { ok: true });
          }
        }

        // Specialized Services
        if (pathname === "/api/admin/specialized-services") {
          if (method === "GET") return sendJson(res, 200, { items: mapSpecializedServices(db) });
          if (method === "POST") {
            const b = await readBody(req);
            const name = String(b?.name ?? "").trim();
            const slug = slugify(b?.id ?? b?.slug ?? name);
            const summary = String(b?.summary ?? "").trim();
            if (!name || !slug || !summary) return sendJson(res, 400, { error: "Name and summary are required." });
            const info = db.prepare(`INSERT INTO specialized_services (slug, name, category, summary, href, sort_order) VALUES (?, ?, ?, ?, ?, ?)`)
              .run(slug, name, b?.category === "Enterprise Focused" ? "Enterprise Focused" : "Top Services", summary, String(b?.href ?? "/services"), Number(b?.sortOrder ?? 15));
            return sendJson(res, 201, { ok: true, id: Number(info.lastInsertRowid) });
          }
        }
        const specMatch = pathname.match(/^\/api\/admin\/specialized-services\/(\d+)$/);
        if (specMatch) {
          const id = Number(specMatch[1]);
          if (method === "PUT") {
            const b = await readBody(req);
            const name = String(b?.name ?? "").trim();
            const slug = slugify(b?.id ?? b?.slug ?? name);
            const summary = String(b?.summary ?? "").trim();
            if (!name || !slug || !summary) return sendJson(res, 400, { error: "Name and summary are required." });
            const r = db.prepare(`UPDATE specialized_services SET slug=?, name=?, category=?, summary=?, href=?, sort_order=?, updated_at=datetime('now') WHERE id=?`)
              .run(slug, name, b?.category === "Enterprise Focused" ? "Enterprise Focused" : "Top Services", summary, String(b?.href ?? "/services"), Number(b?.sortOrder ?? 15), id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Item not found." });
            return sendJson(res, 200, { ok: true });
          }
          if (method === "DELETE") {
            const r = db.prepare("DELETE FROM specialized_services WHERE id = ?").run(id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Item not found." });
            return sendJson(res, 200, { ok: true });
          }
        }

        // Industries
        if (pathname === "/api/admin/industries") {
          if (method === "GET") return sendJson(res, 200, { items: mapIndustries(db) });
          if (method === "POST") {
            const b = await readBody(req);
            const name = String(b?.name ?? "").trim();
            const slug = slugify(b?.id ?? b?.slug ?? name);
            const description = String(b?.description ?? "").trim();
            if (!name || !slug || !description) return sendJson(res, 400, { error: "Name, slug, and description are required." });
            const info = db.prepare(`INSERT INTO industries (slug, name, tagline, description, solutions_json, impact_metric, icon_name, is_featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
              .run(slug, name, String(b?.tagline ?? ""), description, JSON.stringify(b?.solutions ?? []), String(b?.impactMetric ?? ""), String(b?.iconName ?? "Building2"), b?.isFeatured === false ? 0 : 1, Number(b?.sortOrder ?? 10));
            return sendJson(res, 201, { ok: true, id: Number(info.lastInsertRowid) });
          }
        }
        const indMatch = pathname.match(/^\/api\/admin\/industries\/(\d+)$/);
        if (indMatch) {
          const id = Number(indMatch[1]);
          if (method === "PUT") {
            const b = await readBody(req);
            const name = String(b?.name ?? "").trim();
            const slug = slugify(b?.id ?? b?.slug ?? name);
            const description = String(b?.description ?? "").trim();
            if (!name || !slug || !description) return sendJson(res, 400, { error: "Name, slug, and description are required." });
            const r = db.prepare(`UPDATE industries SET slug=?, name=?, tagline=?, description=?, solutions_json=?, impact_metric=?, icon_name=?, is_featured=?, sort_order=?, updated_at=datetime('now') WHERE id=?`)
              .run(slug, name, String(b?.tagline ?? ""), description, JSON.stringify(b?.solutions ?? []), String(b?.impactMetric ?? ""), String(b?.iconName ?? "Building2"), b?.isFeatured === false ? 0 : 1, Number(b?.sortOrder ?? 10), id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Industry not found." });
            return sendJson(res, 200, { ok: true });
          }
          if (method === "DELETE") {
            const r = db.prepare("DELETE FROM industries WHERE id = ?").run(id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Industry not found." });
            return sendJson(res, 200, { ok: true });
          }
        }

        // Products
        if (pathname === "/api/admin/products") {
          if (method === "GET") return sendJson(res, 200, { items: mapProducts(db) });
          if (method === "POST") {
            const b = await readBody(req);
            const name = String(b?.name ?? "").trim();
            const slug = slugify(b?.id ?? b?.slug ?? name);
            const description = String(b?.description ?? "").trim();
            if (!name || !slug || !description) return sendJson(res, 400, { error: "Name, slug, and description are required." });
            const info = db.prepare(`INSERT INTO products (slug, name, category, tagline, description, highlights_json, accent, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
              .run(slug, name, String(b?.category ?? "Fintech"), String(b?.tagline ?? ""), description, JSON.stringify(b?.highlights ?? []), b?.accent === "orange" ? "orange" : "blue", Number(b?.sortOrder ?? 10));
            return sendJson(res, 201, { ok: true, id: Number(info.lastInsertRowid) });
          }
        }
        const prodMatch = pathname.match(/^\/api\/admin\/products\/(\d+)$/);
        if (prodMatch) {
          const id = Number(prodMatch[1]);
          if (method === "PUT") {
            const b = await readBody(req);
            const name = String(b?.name ?? "").trim();
            const slug = slugify(b?.id ?? b?.slug ?? name);
            const description = String(b?.description ?? "").trim();
            if (!name || !slug || !description) return sendJson(res, 400, { error: "Name, slug, and description are required." });
            const r = db.prepare(`UPDATE products SET slug=?, name=?, category=?, tagline=?, description=?, highlights_json=?, accent=?, sort_order=?, updated_at=datetime('now') WHERE id=?`)
              .run(slug, name, String(b?.category ?? "Fintech"), String(b?.tagline ?? ""), description, JSON.stringify(b?.highlights ?? []), b?.accent === "orange" ? "orange" : "blue", Number(b?.sortOrder ?? 10), id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Product not found." });
            return sendJson(res, 200, { ok: true });
          }
          if (method === "DELETE") {
            const r = db.prepare("DELETE FROM products WHERE id = ?").run(id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Product not found." });
            return sendJson(res, 200, { ok: true });
          }
        }

        // Case Studies
        if (pathname === "/api/admin/case-studies") {
          if (method === "GET") return sendJson(res, 200, { items: mapCaseStudies(db) });
          if (method === "POST") {
            const b = await readBody(req);
            const title = String(b?.title ?? "").trim();
            const slug = slugify(b?.slug ?? title);
            const summary = String(b?.summary ?? "").trim();
            if (!title || !slug || !summary) return sendJson(res, 400, { error: "Title, slug, and summary are required." });
            const info = db.prepare(`INSERT INTO case_studies (slug, title, client_region, industry, duration, summary, challenge, solution, results_json, stack_json, accent, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
              .run(slug, title, String(b?.clientRegion ?? ""), String(b?.industry ?? ""), String(b?.duration ?? ""), summary, String(b?.challenge ?? ""), String(b?.solution ?? ""), JSON.stringify(b?.results ?? []), JSON.stringify(b?.stack ?? []), b?.accent === "orange" ? "orange" : "blue", Number(b?.sortOrder ?? 10));
            return sendJson(res, 201, { ok: true, id: Number(info.lastInsertRowid) });
          }
        }
        const csMatch = pathname.match(/^\/api\/admin\/case-studies\/(\d+)$/);
        if (csMatch) {
          const id = Number(csMatch[1]);
          if (method === "PUT") {
            const b = await readBody(req);
            const title = String(b?.title ?? "").trim();
            const slug = slugify(b?.slug ?? title);
            const summary = String(b?.summary ?? "").trim();
            if (!title || !slug || !summary) return sendJson(res, 400, { error: "Title, slug, and summary are required." });
            const r = db.prepare(`UPDATE case_studies SET slug=?, title=?, client_region=?, industry=?, duration=?, summary=?, challenge=?, solution=?, results_json=?, stack_json=?, accent=?, sort_order=?, updated_at=datetime('now') WHERE id=?`)
              .run(slug, title, String(b?.clientRegion ?? ""), String(b?.industry ?? ""), String(b?.duration ?? ""), summary, String(b?.challenge ?? ""), String(b?.solution ?? ""), JSON.stringify(b?.results ?? []), JSON.stringify(b?.stack ?? []), b?.accent === "orange" ? "orange" : "blue", Number(b?.sortOrder ?? 10), id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Case study not found." });
            return sendJson(res, 200, { ok: true });
          }
          if (method === "DELETE") {
            const r = db.prepare("DELETE FROM case_studies WHERE id = ?").run(id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Case study not found." });
            return sendJson(res, 200, { ok: true });
          }
        }

        // Insights
        if (pathname === "/api/admin/insights") {
          if (method === "GET") return sendJson(res, 200, { items: mapInsights(db, true) });
          if (method === "POST") {
            const b = await readBody(req);
            const title = String(b?.title ?? "").trim();
            const slug = slugify(b?.slug ?? title);
            const excerpt = String(b?.excerpt ?? "").trim();
            if (!title || !slug || !excerpt) return sendJson(res, 400, { error: "Title, slug, and excerpt are required." });
            const info = db.prepare(`INSERT INTO insights (slug, title, category, read_time, published_at, excerpt, author, author_role, content_json, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
              .run(slug, title, String(b?.category ?? "Engineering"), String(b?.readTime ?? "5 min read"), String(b?.publishedAt || new Date().toISOString().slice(0, 10)), excerpt, String(b?.author ?? "Capital Soft BD Engineering"), String(b?.authorRole ?? "Architecture Team"), JSON.stringify(b?.content ?? []), b?.status === "draft" ? "draft" : "published");
            return sendJson(res, 201, { ok: true, id: Number(info.lastInsertRowid) });
          }
        }
        const insMatch = pathname.match(/^\/api\/admin\/insights\/(\d+)$/);
        if (insMatch) {
          const id = Number(insMatch[1]);
          if (method === "PUT") {
            const b = await readBody(req);
            const title = String(b?.title ?? "").trim();
            const slug = slugify(b?.slug ?? title);
            const excerpt = String(b?.excerpt ?? "").trim();
            if (!title || !slug || !excerpt) return sendJson(res, 400, { error: "Title, slug, and excerpt are required." });
            const r = db.prepare(`UPDATE insights SET slug=?, title=?, category=?, read_time=?, published_at=?, excerpt=?, author=?, author_role=?, content_json=?, status=?, updated_at=datetime('now') WHERE id=?`)
              .run(slug, title, String(b?.category ?? "Engineering"), String(b?.readTime ?? "5 min read"), String(b?.publishedAt || new Date().toISOString().slice(0, 10)), excerpt, String(b?.author ?? "Capital Soft BD Engineering"), String(b?.authorRole ?? "Architecture Team"), JSON.stringify(b?.content ?? []), b?.status === "draft" ? "draft" : "published", id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Insight not found." });
            return sendJson(res, 200, { ok: true });
          }
          if (method === "DELETE") {
            const r = db.prepare("DELETE FROM insights WHERE id = ?").run(id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Insight not found." });
            return sendJson(res, 200, { ok: true });
          }
        }

        // Testimonials
        if (pathname === "/api/admin/testimonials") {
          if (method === "GET") return sendJson(res, 200, { items: mapTestimonials(db) });
          if (method === "POST") {
            const b = await readBody(req);
            const quote = String(b?.quote ?? "").trim();
            const author = String(b?.author ?? "").trim();
            const company = String(b?.company ?? "").trim();
            if (!quote || !author || !company) return sendJson(res, 400, { error: "Quote, author, and company are required." });
            const info = db.prepare(`INSERT INTO testimonials (quote, author, role, company, region, rating, project_type, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
              .run(quote, author, String(b?.role ?? ""), company, String(b?.region ?? ""), Math.min(5, Math.max(1, Number(b?.rating ?? 5))), String(b?.projectType ?? ""), Number(b?.sortOrder ?? 10));
            return sendJson(res, 201, { ok: true, id: Number(info.lastInsertRowid) });
          }
        }
        const testMatch = pathname.match(/^\/api\/admin\/testimonials\/(\d+)$/);
        if (testMatch) {
          const id = Number(testMatch[1]);
          if (method === "PUT") {
            const b = await readBody(req);
            const quote = String(b?.quote ?? "").trim();
            const author = String(b?.author ?? "").trim();
            const company = String(b?.company ?? "").trim();
            if (!quote || !author || !company) return sendJson(res, 400, { error: "Quote, author, and company are required." });
            const r = db.prepare(`UPDATE testimonials SET quote=?, author=?, role=?, company=?, region=?, rating=?, project_type=?, sort_order=?, updated_at=datetime('now') WHERE id=?`)
              .run(quote, author, String(b?.role ?? ""), company, String(b?.region ?? ""), Math.min(5, Math.max(1, Number(b?.rating ?? 5))), String(b?.projectType ?? ""), Number(b?.sortOrder ?? 10), id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Testimonial not found." });
            return sendJson(res, 200, { ok: true });
          }
          if (method === "DELETE") {
            const r = db.prepare("DELETE FROM testimonials WHERE id = ?").run(id);
            if (r.changes === 0) return sendJson(res, 404, { error: "Testimonial not found." });
            return sendJson(res, 200, { ok: true });
          }
        }

        // Settings
        if (pathname === "/api/admin/settings") {
          if (method === "GET") return sendJson(res, 200, { settings: getSiteSettings(db) });
          if (method === "PUT") {
            const b = await readBody(req);
            if (b?.passwordUpdate) {
              const cur = String(b.passwordUpdate.currentPassword ?? "");
              const nextPw = String(b.passwordUpdate.newPassword ?? "");
              if (!cur || nextPw.length < 6) {
                return sendJson(res, 400, { error: "Current password and a new password (min 6 chars) are required." });
              }
              const user = db.prepare("SELECT id, password_hash FROM admin_users WHERE id = ?").get(session.userId);
              if (!user || !verifyPassword(cur, user.password_hash)) {
                return sendJson(res, 400, { error: "Current password is incorrect." });
              }
              db.prepare("UPDATE admin_users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?").run(hashPassword(nextPw), user.id);
              return sendJson(res, 200, { ok: true, passwordUpdated: true });
            }

            const merged = { ...getSiteSettings(db), ...b };
            db.prepare(`INSERT INTO site_settings (key, value, updated_at) VALUES ('site_config', ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')`)
              .run(JSON.stringify(merged));
            return sendJson(res, 200, { ok: true, settings: merged });
          }
        }
      }

      return sendJson(res, 404, { error: "Endpoint not found." });
    } catch (err) {
      return sendJson(res, 400, {
        error: err instanceof Error ? err.message : "Bad request",
      });
    }
  });
}

// Start server when executed directly
const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const server = createApiServer();
  server.listen(PORT, HOST, () => {
    console.log(`Capital Soft BD Backend API listening on http://${HOST}:${PORT}`);
  });
}
