import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";
import {
  buildMetadata,
  getOrganizationSchema,
  getWebsiteSchema,
  SITE_CONFIG,
} from "@/lib/seo";
import {
  getSiteSettings,
  getServices,
  getSpecializedServices,
  getIndustries,
  getProducts,
  getCaseStudies,
  getTestimonials,
} from "@/lib/content-service";

export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#002884",
};

export const metadata: Metadata = {
  ...buildMetadata({
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    path: "/",
  }),
  icons: {
    icon: [{ url: SITE_CONFIG.topbarIconPath, type: "image/png" }],
    shortcut: SITE_CONFIG.topbarIconPath,
    apple: SITE_CONFIG.topbarIconPath,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = getOrganizationSchema();
  const webSchema = getWebsiteSchema();

  const siteSettings = getSiteSettings();
  const services = getServices(false);
  const specializedServices = getSpecializedServices();
  const industries = getIndustries(false);
  const products = getProducts();
  const caseStudies = getCaseStudies();
  const testimonials = getTestimonials();

  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-white text-[#0b1528] antialiased selection:bg-[#0062e6] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSchema) }}
        />
        <SiteChrome
          siteSettings={siteSettings}
          services={services}
          specializedServices={specializedServices}
          industries={industries}
          products={products}
          caseStudies={caseStudies}
          testimonials={testimonials}
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
