import type { Metadata } from "next";

export const SITE_CONFIG = {
  name: "Capital Soft BD",
  legalName: "Capital Soft BD Ltd.",
  tagline: "Enterprise Software Engineering, AI Systems & Dedicated Tech Teams",
  description:
    "Capital Soft BD is a full-cycle software engineering and IT consulting firm delivering custom web & mobile platforms, AI automation, cloud architecture, and dedicated development squads from Dhaka to global enterprises.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://capitalsoftbd.com",
  email: "capitalsoftbd@gmail.com",
  salesEmail: "sales@capitalsoftbd.tech",
  phone: "01634923784",
  whatsappUrl: "https://wa.me/8801634923784",
  location: "Banani Commercial Area, Dhaka 1213, Bangladesh",
  logoPath: "/images/capital-soft-bd-logo.png",
  topbarIconPath: "/images/capital-soft-bd-topbar-icon.png",
  locale: "en_US",
  foundedYear: 2021,
  socialLinks: {
    linkedin: "https://www.linkedin.com/company/capital-soft-bd",
    twitter: "https://x.com/capitalsoftbd",
    youtube: "https://www.youtube.com/@CapitalSoftBD",
    facebook: "https://www.facebook.com/capitalsoftbd/",
  },
};

interface BuildMetaInput {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  type?: "website" | "article";
}

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  type = "website",
}: BuildMetaInput): Metadata {
  const canonical = `${SITE_CONFIG.url}${path === "/" ? "" : path}`;
  const fullTitle =
    title === SITE_CONFIG.name ? `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}` : `${title} | ${SITE_CONFIG.name}`;

  const defaultKeywords = [
    "Capital Soft BD",
    "Software Development Company Bangladesh",
    "Custom Software Engineering",
    "Node.js Backend Development",
    "Next.js Enterprise Web Apps",
    "AI Software Development",
    "Staff Augmentation Dhaka",
    "Cloud DevOps Services",
    "IT Consulting Bangladesh",
  ];

  return {
    title: fullTitle,
    description,
    keywords: [...new Set([...defaultKeywords, ...keywords])],
    authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    metadataBase: new URL(SITE_CONFIG.url),
    alternates: {
      canonical,
    },
    openGraph: {
      type,
      locale: SITE_CONFIG.locale,
      url: canonical,
      siteName: SITE_CONFIG.name,
      title: fullTitle,
      description,
      images: [
        {
          url: SITE_CONFIG.logoPath,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.name} — Enterprise Software & AI Engineering`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SITE_CONFIG.logoPath],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}${SITE_CONFIG.logoPath}`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Banani Commercial Area",
      addressLocality: "Dhaka",
      postalCode: "1213",
      addressCountry: "BD",
    },
    sameAs: [
      "https://www.linkedin.com/company/capital-soft-bd",
      "https://x.com/capitalsoftbd",
      "https://www.youtube.com/@CapitalSoftBD",
      "https://www.facebook.com/capitalsoftbd/",
    ],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
  };
}
