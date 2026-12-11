import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getDb, getDbFileSizeBytes } from "@/lib/db";
import { getInquiries } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  const db = getDb();
  const count = (table: string, where = "") =>
    (db.prepare(`SELECT COUNT(*) AS c FROM ${table} ${where}`).get() as { c: number }).c;

  const stats = {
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
  };

  return NextResponse.json({
    stats,
    recentInquiries: getInquiries().slice(0, 6),
    system: {
      nodeVersion: process.version,
      dbSizeBytes: getDbFileSizeBytes(),
      environment: process.env.NODE_ENV || "development",
    },
  });
}
