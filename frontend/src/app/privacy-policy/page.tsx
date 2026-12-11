import { buildMetadata, SITE_CONFIG } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name} describing how inquiry and newsletter information is handled.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0b1528]">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-500">Last updated: December 2026</p>
        <p className="text-slate-700 leading-relaxed">
          {SITE_CONFIG.legalName} (&ldquo;{SITE_CONFIG.name}&rdquo;) respects your privacy. Information submitted through our consultation or newsletter forms—such as your name, company name, work email, phone number, and project brief—is used solely to respond to your request and deliver requested updates.
        </p>
        <h2 className="text-xl font-bold text-[#0b1528] pt-2">
          Data Usage &amp; Confidentiality
        </h2>
        <p className="text-slate-700 leading-relaxed">
          We never sell or rent personal contact details to third parties. Project briefs shared with our solutions team are treated as confidential and can be covered by a mutual Non-Disclosure Agreement (NDA) prior to technical discovery.
        </p>
        <h2 className="text-xl font-bold text-[#0b1528] pt-2">Contact</h2>
        <p className="text-slate-700 leading-relaxed">
          For data access or deletion requests, email{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#0062e6] underline">
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
