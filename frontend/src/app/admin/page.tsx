import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getDb, getDbFileSizeBytes } from "@/lib/db";
import {
  getInquiries,
  getServices,
  getSpecializedServices,
  getProducts,
  getIndustries,
  getCaseStudies,
  getInsights,
  getTestimonials,
  getSiteSettings,
} from "@/lib/content-service";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const db = getDb();
  const count = (table: string, where = "") =>
    (db.prepare(`SELECT COUNT(*) AS c FROM ${table} ${where}`).get() as { c: number }).c;

  const initialData = {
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
    system: {
      nodeVersion: process.version,
      dbSizeBytes: getDbFileSizeBytes(),
      environment: process.env.NODE_ENV || "development",
    },
    inquiries: getInquiries(),
    services: getServices(true),
    specializedServices: getSpecializedServices(),
    products: getProducts(),
    industries: getIndustries(false),
    caseStudies: getCaseStudies(),
    insights: getInsights(true),
    testimonials: getTestimonials(),
    settings: getSiteSettings(),
  };

  return <AdminDashboardClient username={session.username} initialData={initialData} />;
}
