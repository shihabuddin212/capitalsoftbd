import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { getCaseStudyBySlug } from "@/lib/content-service";
import { buildMetadata } from "@/lib/seo";
import { CtaBanner } from "@/components/CtaBanner";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};
  return buildMetadata({
    title: cs.title,
    description: cs.summary,
    path: `/case-studies/${cs.slug}`,
    keywords: cs.stack,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  return (
    <>
      <section className="bg-[#060e24] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00a6ff] hover:text-white mb-6"
          >
            <ArrowLeft className="h-4 w-4" /> All Case Studies
          </Link>

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#ffa800]">
              <span>{cs.industry}</span>
              <span>•</span>
              <span>{cs.clientRegion}</span>
              <span>•</span>
              <span>{cs.duration}</span>
            </div>
            <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {cs.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              {cs.summary}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
            {cs.results.map((r) => (
              <div key={r.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-3xl font-extrabold font-mono text-[#00a6ff]">{r.metric}</p>
                <p className="mt-1 text-xs font-semibold text-slate-300">{r.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-3xl border border-[#e2eaf6] bg-[#f9fbff] p-7 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b1528]">
                The Business Challenge
              </h2>
              <p className="mt-3 text-slate-700 leading-relaxed">{cs.challenge}</p>
            </div>

            <div className="rounded-3xl border border-[#e2eaf6] bg-white p-7 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b1528]">
                Capital Soft BD Engineering Solution
              </h2>
              <p className="mt-3 text-slate-700 leading-relaxed">{cs.solution}</p>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl border border-[#e2eaf6] bg-[#f5f8ff] p-7">
              <h3 className="text-lg font-extrabold text-[#0b1528]">Architecture Stack</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {cs.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#dce6f7] px-3 py-1.5 text-sm font-bold text-[#002884]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#ff5e00]" />
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href="/contact"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-bold text-white"
              >
                Build a Similar System <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
