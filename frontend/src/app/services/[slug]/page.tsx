import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { getServiceBySlug } from "@/lib/content-service";
import { buildMetadata } from "@/lib/seo";
import { DynamicIcon } from "@/components/DynamicIcon";
import { CtaBanner } from "@/components/CtaBanner";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
    keywords: service.technologies,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <section className="bg-[#060e24] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00a6ff] hover:text-white mb-6"
          >
            <ArrowLeft className="h-4 w-4" /> Back to All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-[#ffa800] mb-4">
                <DynamicIcon name={service.iconName} className="h-4 w-4" />
                <span>{service.category}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                {service.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {service.heroPitch}
              </p>
              <div className="mt-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-flame px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:brightness-110 transition-all"
                >
                  Discuss Your {service.shortTitle} Project <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-1 gap-3">
              {service.outcomes.map((o) => (
                <div
                  key={o.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <p className="text-2xl font-extrabold font-mono text-[#00a6ff]">
                    {o.value}
                  </p>
                  <p className="text-xs font-semibold text-slate-300 mt-1">{o.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1528]">
              Key Engineering Deliverables
            </h2>
            <div className="space-y-3.5">
              {service.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[#e2eaf6] bg-[#f9fbff] p-4 sm:p-5"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#0062e6] shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-slate-800 font-medium">{item}</p>
                </div>
              ))}
            </div>

            {service.faqs.length > 0 && (
              <div className="pt-8">
                <h2 className="text-2xl font-extrabold text-[#0b1528] mb-4">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {service.faqs.map((f) => (
                    <div
                      key={f.q}
                      className="rounded-2xl border border-[#e2eaf6] p-5 bg-white"
                    >
                      <h3 className="flex items-start gap-2 text-base font-bold text-[#0b1528]">
                        <HelpCircle className="h-5 w-5 text-[#ff5e00] shrink-0 mt-0.5" />
                        <span>{f.q}</span>
                      </h3>
                      <p className="mt-2 pl-7 text-sm text-slate-600 leading-relaxed">
                        {f.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#e2eaf6] bg-[#f5f8ff] p-7 sticky top-28">
              <h3 className="text-lg font-extrabold text-[#0b1528]">
                Primary Technologies Used
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Standardized tools our engineers use to deliver {service.shortTitle.toLowerCase()} reliably.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl bg-white border border-[#dce6f7] px-3.5 py-2 text-sm font-bold text-[#002884]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-[#dce6f7]">
                <p className="text-sm font-bold text-[#0b1528]">
                  Need a custom technical proposal?
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Share your requirements and get an architecture &amp; cost estimate within 24 hours.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-bold text-white"
                >
                  Request Estimate <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
