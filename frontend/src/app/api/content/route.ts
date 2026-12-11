import { NextResponse } from "next/server";
import {
  getServices,
  getSpecializedServices,
  getIndustries,
  getProducts,
  getCaseStudies,
  getInsights,
  getTestimonials,
  getSiteSettings,
} from "@/lib/content-service";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    siteSettings: getSiteSettings(),
    services: getServices(false),
    specializedServices: getSpecializedServices(),
    industries: getIndustries(false),
    products: getProducts(),
    caseStudies: getCaseStudies(),
    insights: getInsights(false),
    testimonials: getTestimonials(),
  });
}
