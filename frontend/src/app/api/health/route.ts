import { NextResponse } from "next/server";
import { getDb, getDbFileSizeBytes } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    let backendApi = "standalone";
    const backendUrl = process.env.BACKEND_API_URL?.replace(/\/+$/, "");
    if (backendUrl) {
      try {
        const res = await fetch(`${backendUrl}/api/health`, {
          signal: AbortSignal.timeout(1500),
        });
        backendApi = res.ok ? "connected" : "degraded";
      } catch {
        backendApi = "fallback-sqlite";
      }
    }

    const db = getDb();
    const counts = {
      services: (db.prepare("SELECT COUNT(*) AS c FROM services").get() as { c: number }).c,
      products: (db.prepare("SELECT COUNT(*) AS c FROM products").get() as { c: number }).c,
      industries: (db.prepare("SELECT COUNT(*) AS c FROM industries").get() as { c: number }).c,
      caseStudies: (db.prepare("SELECT COUNT(*) AS c FROM case_studies").get() as { c: number }).c,
      insights: (db.prepare("SELECT COUNT(*) AS c FROM insights").get() as { c: number }).c,
      inquiries: (db.prepare("SELECT COUNT(*) AS c FROM inquiries").get() as { c: number }).c,
    };
    return NextResponse.json({
      status: "ok",
      service: "capital-soft-bd-frontend",
      backendApi,
      database: "sqlite-connected",
      dbSizeBytes: getDbFileSizeBytes(),
      counts,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json(
      {
        status: "error",
        database: "disconnected",
        error: err instanceof Error ? err.message : "Unknown database error",
      },
      { status: 500 }
    );
  }
}
