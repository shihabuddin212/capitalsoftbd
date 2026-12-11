import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCaseStudies } from "@/lib/content-service";
import { buildMetadata } from "@/lib/seo";
import { CtaBanner } from "@/components/CtaBanner";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Case Studies & Engineering Portfolio",
  description:
    "See how Capital Soft BD delivers measurable results across Fintech settlement portals, SEO-first eCommerce, and AI-enabled Healthcare platforms.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const caseStudies = getCaseStudies();
  return (
    <>
      <section className="bg-[#060e24] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffa800]">
              Case Studies
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">
              Real-World Systems Engineered for{" "}
              <span className="text-flame-gradient">Measurable Impact</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Every project is measured by reliability, conversion lift, and operational speed. Explore how our engineering squads solve complex domain bottlenecks.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {caseStudies.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="group flex flex-col justify-between rounded-3xl border border-[#e2eaf6] bg-[#f9fbff] overflow-hidden hover:bg-white hover:shadow-xl transition-all"
            >
              <div>
                <div
                  className={`h-2 w-full ${
                    cs.accent === "blue" ? "bg-brand-gradient" : "bg-brand-flame"
                  }`}
                />
                <div className="p-7">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
                    <span className="text-[#0062e6]">{cs.industry}</span>
                    <span>{cs.clientRegion}</span>
                  </div>
                  <h2 className="mt-3 text-xl font-extrabold text-[#0b1528] group-hover:text-[#002884]">
                    {cs.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{cs.summary}</p>
                  <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-white border border-[#e2eaf6] p-3.5">
                    {cs.results.map((r) => (
                      <div key={r.label}>
                        <p className="text-lg font-extrabold font-mono text-[#002884]">{r.metric}</p>
                        <p className="text-[11px] text-slate-500">{r.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="px-7 pb-7 pt-3 flex items-center justify-between border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-500">{cs.duration}</span>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-[#0062e6] group-hover:text-[#ff5e00]">
                  Read Full Story <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
