import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { ENGAGEMENT_MODELS } from "@/data/site-data";
import { getServices, getSpecializedServices } from "@/lib/content-service";
import { DynamicIcon } from "@/components/DynamicIcon";
import { CtaBanner } from "@/components/CtaBanner";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Software Development & IT Services",
  description:
    "Explore Capital Soft BD services: custom software engineering, SEO-ready Next.js web platforms, mobile apps, AI systems, Node.js backends, Cloud DevOps, and dedicated teams.",
  path: "/services",
});

export default function ServicesPage() {
  const services = getServices(false);
  const specializedServices = getSpecializedServices();
  return (
    <>
      <section className="bg-[#060e24] text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="dark-grid-pattern absolute inset-0 opacity-60 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00a6ff]">
              Full-Cycle Capabilities
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Enterprise Software Engineering,{" "}
              <span className="text-flame-gradient">Built to Scale</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              From rapid MVP launches to multi-region Node.js backends and AI-driven workflows, Capital Soft BD delivers clean, maintainable systems tailored to your growth stage.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service) => (
              <div
                key={service.slug}
                className="flex flex-col justify-between rounded-3xl border border-[#e2eaf6] bg-[#f9fbff] p-7 hover:bg-white hover:shadow-xl transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        service.accent === "blue"
                          ? "bg-[#eef4ff] text-[#0062e6]"
                          : "bg-[#fff2e8] text-[#ff5e00]"
                      }`}
                    >
                      <DynamicIcon name={service.iconName} className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-white border border-[#e2eaf6] px-3 py-1 text-xs font-bold text-slate-600">
                      {service.category}
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold text-[#0b1528]">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.summary}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {service.deliverables.slice(0, 3).map((d) => (
                      <li key={d} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-[#0062e6] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200/80 flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#002884] hover:text-[#ff5e00] transition-colors"
                  >
                    View Deliverables &amp; FAQs <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#f5f8ff] border-t border-[#e2eaf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1528]">
              Specialized Services &amp; Enterprise Practices
            </h2>
            <p className="mt-2 text-slate-600">
              Dedicated domain engineering across AI-DLC, data migration, CMS/commerce platforms, and enterprise automation.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {specializedServices.map((item) => (
              <Link
                key={item.id}
                id={item.id}
                href={item.href}
                className="scroll-mt-28 group rounded-2xl bg-white border border-[#e2eaf6] p-6 hover:border-[#0062e6]/50 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0062e6]">
                    <span className="h-1.5 w-1.5 rounded-[1px] bg-[#0062e6]" />
                    {item.category}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#0b1528] group-hover:text-[#002884]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0062e6] group-hover:text-[#ff5e00]">
                  Learn More <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-t border-[#e2eaf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1528]">
              Flexible Engagement Models
            </h2>
            <p className="mt-2 text-slate-600">
              Scale engineering capacity on your terms—dedicated pods, staff augmentation, or fixed-scope delivery.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ENGAGEMENT_MODELS.map((m) => (
              <div
                key={m.id}
                id={m.id}
                className="scroll-mt-28 rounded-2xl bg-[#f9fbff] border border-[#e2eaf6] p-7"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#ff5e00]">
                  {m.timeline}
                </span>
                <h3 className="mt-2 text-xl font-bold text-[#0b1528]">{m.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{m.bestFor}</p>
                <ul className="mt-4 space-y-2">
                  {m.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-[#0062e6] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
