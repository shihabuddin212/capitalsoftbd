"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type {
  SiteSettingsData,
  DbServiceItem,
  DbSpecializedServiceItem,
  DbIndustryItem,
  DbProductItem,
  DbCaseStudyItem,
  DbTestimonialItem,
} from "@/lib/content-service";

export interface SiteChromeProps {
  children: React.ReactNode;
  siteSettings: SiteSettingsData;
  services: DbServiceItem[];
  specializedServices: DbSpecializedServiceItem[];
  industries: DbIndustryItem[];
  products: DbProductItem[];
  caseStudies: DbCaseStudyItem[];
  testimonials: DbTestimonialItem[];
}

export function SiteChrome({
  children,
  siteSettings,
  services,
  specializedServices,
  industries,
  products,
  caseStudies,
  testimonials,
}: SiteChromeProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return <main className="flex-1 min-h-screen">{children}</main>;
  }

  return (
    <>
      <Header
        siteSettings={siteSettings}
        services={services}
        specializedServices={specializedServices}
        industries={industries}
        products={products}
        caseStudies={caseStudies}
        testimonials={testimonials}
      />
      <main className="flex-1">{children}</main>
      <Footer siteSettings={siteSettings} services={services} />
    </>
  );
}
