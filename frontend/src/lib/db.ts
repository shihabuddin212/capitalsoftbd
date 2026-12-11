import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import {
  SERVICES,
  SPECIALIZED_SERVICES,
  INDUSTRIES,
  ADDITIONAL_INDUSTRIES,
  PRODUCTS_CATALOG,
  CASE_STUDIES,
  INSIGHTS,
  TESTIMONIALS,
} from "@/data/site-data";
import { SITE_CONFIG } from "@/lib/seo";

const globalForDb = globalThis as unknown as {
  __csbdDb?: DatabaseSync;
  __csbdDbPath?: string;
};

export function resolveDatabasePath(): string {
  if (process.env.DATABASE_PATH) {
    return path.resolve(process.env.DATABASE_PATH);
  }
  const cwd = process.cwd();
  const projectRoot = cwd.endsWith(path.join(".next", "standalone"))
    ? path.resolve(cwd, "..", "..")
    : cwd;
  const sharedBackendData = path.resolve(projectRoot, "..", "backend", "data");
  if (fs.existsSync(/*turbopackIgnore: true*/ path.resolve(projectRoot, "..", "backend"))) {
    return path.join(sharedBackendData, "capitalsoftbd.db");
  }
  return path.join(projectRoot, "data", "capitalsoftbd.db");
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, key] = storedHash.split(":");
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function initSchema(db: DatabaseSync) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'superadmin',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      short_title TEXT NOT NULL,
      category TEXT NOT NULL,
      accent TEXT NOT NULL DEFAULT 'blue',
      icon_name TEXT NOT NULL DEFAULT 'Code2',
      summary TEXT NOT NULL,
      hero_pitch TEXT NOT NULL,
      deliverables_json TEXT NOT NULL DEFAULT '[]',
      technologies_json TEXT NOT NULL DEFAULT '[]',
      outcomes_json TEXT NOT NULL DEFAULT '[]',
      faqs_json TEXT NOT NULL DEFAULT '[]',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS specialized_services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Top Services',
      summary TEXT NOT NULL,
      href TEXT NOT NULL DEFAULT '/services',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS industries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      tagline TEXT NOT NULL,
      description TEXT NOT NULL,
      solutions_json TEXT NOT NULL DEFAULT '[]',
      impact_metric TEXT NOT NULL DEFAULT '',
      icon_name TEXT NOT NULL DEFAULT 'Building2',
      is_featured INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Fintech',
      tagline TEXT NOT NULL,
      description TEXT NOT NULL,
      highlights_json TEXT NOT NULL DEFAULT '[]',
      accent TEXT NOT NULL DEFAULT 'blue',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS case_studies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      client_region TEXT NOT NULL,
      industry TEXT NOT NULL,
      duration TEXT NOT NULL,
      summary TEXT NOT NULL,
      challenge TEXT NOT NULL,
      solution TEXT NOT NULL,
      results_json TEXT NOT NULL DEFAULT '[]',
      stack_json TEXT NOT NULL DEFAULT '[]',
      accent TEXT NOT NULL DEFAULT 'blue',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS insights (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      read_time TEXT NOT NULL DEFAULT '5 min read',
      published_at TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      author TEXT NOT NULL DEFAULT 'Capital Soft BD Engineering',
      author_role TEXT NOT NULL DEFAULT 'Architecture Team',
      content_json TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL DEFAULT 'published',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quote TEXT NOT NULL,
      author TEXT NOT NULL,
      role TEXT NOT NULL,
      company TEXT NOT NULL,
      region TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      project_type TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_id TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      company TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL DEFAULT '',
      service TEXT NOT NULL DEFAULT '',
      engagement TEXT NOT NULL DEFAULT '',
      budget TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      admin_notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

function seedInitialData(db: DatabaseSync) {
  // Always ensure default Admin user exists
  const adminUsername = process.env.ADMIN_USERNAME || "Admin";
  const adminPassword = process.env.ADMIN_PASSWORD || "@71green";
  const existingAdmin = db
    .prepare("SELECT id FROM admin_users WHERE username = ?")
    .get(adminUsername);

  if (!existingAdmin) {
    db.prepare(
      "INSERT INTO admin_users (username, password_hash, role) VALUES (?, ?, 'superadmin')"
    ).run(adminUsername, hashPassword(adminPassword));
  }

  // Ensure auth_secret exists in DB so sessions persist across restarts
  const existingSecret = db
    .prepare("SELECT value FROM site_settings WHERE key = 'auth_secret'")
    .get() as { value: string } | undefined;
  if (!existingSecret) {
    const secret = process.env.AUTH_SECRET || crypto.randomBytes(32).toString("hex");
    db.prepare("INSERT INTO site_settings (key, value) VALUES ('auth_secret', ?)").run(
      secret
    );
  }

  // Run one-time content seed
  const seededFlag = db
    .prepare("SELECT value FROM site_settings WHERE key = 'initial_seed_v1'")
    .get();
  if (seededFlag) return;

  const insertSetting = db.prepare(
    "INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)"
  );
  insertSetting.run(
    "site_config",
    JSON.stringify({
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
    })
  );

  const insertService = db.prepare(`
    INSERT OR IGNORE INTO services (
      slug, title, short_title, category, accent, icon_name, summary, hero_pitch,
      deliverables_json, technologies_json, outcomes_json, faqs_json, sort_order, is_published
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
  `);
  SERVICES.forEach((s, idx) => {
    insertService.run(
      s.slug,
      s.title,
      s.shortTitle,
      s.category,
      s.accent,
      s.iconName,
      s.summary,
      s.heroPitch,
      JSON.stringify(s.deliverables),
      JSON.stringify(s.technologies),
      JSON.stringify(s.outcomes),
      JSON.stringify(s.faqs),
      idx + 1
    );
  });

  const insertSpecService = db.prepare(`
    INSERT OR IGNORE INTO specialized_services (slug, name, category, summary, href, sort_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  SPECIALIZED_SERVICES.forEach((s, idx) => {
    insertSpecService.run(s.id, s.name, s.category, s.summary, s.href, idx + 1);
  });

  const insertIndustry = db.prepare(`
    INSERT OR IGNORE INTO industries (
      slug, name, tagline, description, solutions_json, impact_metric, icon_name, is_featured, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  INDUSTRIES.forEach((ind, idx) => {
    insertIndustry.run(
      ind.id,
      ind.name,
      ind.tagline,
      ind.description,
      JSON.stringify(ind.solutions),
      ind.impactMetric,
      ind.iconName,
      1,
      idx + 1
    );
  });
  ADDITIONAL_INDUSTRIES.forEach((ind, idx) => {
    insertIndustry.run(
      ind.id,
      ind.name,
      ind.tagline,
      ind.description,
      JSON.stringify(ind.solutions),
      ind.impactMetric,
      ind.iconName,
      0,
      INDUSTRIES.length + idx + 1
    );
  });

  const insertProduct = db.prepare(`
    INSERT OR IGNORE INTO products (
      slug, name, category, tagline, description, highlights_json, accent, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  PRODUCTS_CATALOG.forEach((p, idx) => {
    insertProduct.run(
      p.id,
      p.name,
      p.category,
      p.tagline,
      p.description,
      JSON.stringify(p.highlights),
      p.accent,
      idx + 1
    );
  });

  const insertCaseStudy = db.prepare(`
    INSERT OR IGNORE INTO case_studies (
      slug, title, client_region, industry, duration, summary, challenge, solution,
      results_json, stack_json, accent, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  CASE_STUDIES.forEach((cs, idx) => {
    insertCaseStudy.run(
      cs.slug,
      cs.title,
      cs.clientRegion,
      cs.industry,
      cs.duration,
      cs.summary,
      cs.challenge,
      cs.solution,
      JSON.stringify(cs.results),
      JSON.stringify(cs.stack),
      cs.accent,
      idx + 1
    );
  });

  const insertInsight = db.prepare(`
    INSERT OR IGNORE INTO insights (
      slug, title, category, read_time, published_at, excerpt, author, author_role, content_json, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'published')
  `);
  INSIGHTS.forEach((post) => {
    insertInsight.run(
      post.slug,
      post.title,
      post.category,
      post.readTime,
      post.publishedAt,
      post.excerpt,
      post.author,
      post.authorRole,
      JSON.stringify(post.content)
    );
  });

  const insertTestimonial = db.prepare(`
    INSERT INTO testimonials (quote, author, role, company, region, rating, project_type, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  TESTIMONIALS.forEach((t, idx) => {
    insertTestimonial.run(
      t.quote,
      t.author,
      t.role,
      t.company,
      t.region,
      t.rating,
      t.projectType,
      idx + 1
    );
  });

  insertSetting.run("initial_seed_v1", "1");
}

export function getDb(): DatabaseSync {
  if (globalForDb.__csbdDb) {
    return globalForDb.__csbdDb;
  }

  const dbPath = resolveDatabasePath();
  fs.mkdirSync(/*turbopackIgnore: true*/ path.dirname(dbPath), { recursive: true });

  const db = new DatabaseSync(dbPath);
  initSchema(db);
  seedInitialData(db);

  globalForDb.__csbdDb = db;
  globalForDb.__csbdDbPath = dbPath;
  return db;
}

export function getDbFileSizeBytes(): number {
  try {
    const dbPath = globalForDb.__csbdDbPath || resolveDatabasePath();
    if (!fs.existsSync(/*turbopackIgnore: true*/ dbPath)) return 0;
    return fs.statSync(/*turbopackIgnore: true*/ dbPath).size;
  } catch {
    return 0;
  }
}
