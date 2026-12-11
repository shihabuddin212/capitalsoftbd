import { buildMetadata, SITE_CONFIG } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description: `Terms of Service governing access to ${SITE_CONFIG.name} website and consulting inquiries.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0b1528]">
          Terms of Service
        </h1>
        <p className="text-sm text-slate-500">Last updated: December 2026</p>
        <p className="text-slate-700 leading-relaxed">
          By accessing the {SITE_CONFIG.name} website, you agree to use its content for lawful informational and business inquiry purposes. All custom software, consulting, and staff augmentation engagements are governed by a separately executed Master Services Agreement (MSA) and Statement of Work (SOW).
        </p>
        <h2 className="text-xl font-bold text-[#0b1528] pt-2">Intellectual Property</h2>
        <p className="text-slate-700 leading-relaxed">
          The {SITE_CONFIG.name} brand name, logo, original copy, and interface design are the property of {SITE_CONFIG.legalName}. Client project deliverables transfer IP ownership according to the signed SOW.
        </p>
      </div>
    </section>
  );
}
