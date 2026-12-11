import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getIndustries } from "@/lib/content-service";
import { buildMetadata } from "@/lib/seo";
import { DynamicIcon } from "@/components/DynamicIcon";
import { CtaBanner } from "@/components/CtaBanner";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Industries We Serve",
  description:
    "Domain-tailored software engineering by Capital Soft BD for Fintech, Healthcare, eCommerce, Logistics, EdTech, and SaaS enterprises.",
  path: "/industries",
});

export default function IndustriesPage() {
  const industries = getIndustries(false);
  return (
    <>
      <section className="bg-[#060e24] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffa800]">
              Industry Focus
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">
              Tailored Engineering for{" "}
              <span className="text-brand-gradient bg-gradient-to-r from-[#00a6ff] to-[#ffa800] bg-clip-text text-transparent">
                Regulated &amp; High-Scale Sectors
              </span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Every vertical carries unique compliance, throughput, and user experience requirements. We align our software architectures directly with your sector realities.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {industries.map((ind) => (
            <div
              key={ind.id}
              id={ind.id}
              className="scroll-mt-28 rounded-3xl border border-[#e2eaf6] bg-[#f9fbff] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                    <DynamicIcon name={ind.iconName} className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#ff5e00]">
                      {ind.impactMetric}
                    </span>
                    <h2 className="text-2xl font-extrabold text-[#0b1528]">
                      {ind.name}
                    </h2>
                  </div>
                </div>
                <p className="text-base font-semibold text-[#002884]">{ind.tagline}</p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {ind.description}
                </p>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-white border border-[#e2eaf6] p-6 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Typical Solutions Delivered
                </p>
                <ul className="space-y-2.5">
                  {ind.solutions.map((sol) => (
                    <li key={sol} className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
                      <CheckCircle2 className="h-4 w-4 text-[#0062e6] shrink-0" />
                      <span>{sol}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="pt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#ff5e00] hover:text-[#002884] transition-colors"
                >
                  Consult on {ind.name} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
