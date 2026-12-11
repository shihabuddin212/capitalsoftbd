import { buildMetadata } from "@/lib/seo";
import { TECH_CATEGORIES } from "@/data/site-data";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata = buildMetadata({
  title: "Technology Stack & Engineering Capabilities",
  description:
    "Explore the modern technology stack powering Capital Soft BD solutions: Next.js, React, TypeScript, Node.js, PostgreSQL, Python AI, Docker, and private VPS/Cloud setups.",
  path: "/technologies",
});

export default function TechnologiesPage() {
  return (
    <>
      <section className="bg-[#060e24] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00a6ff]">
              Tech Capabilities
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">
              Battle-Tested Stacks for{" "}
              <span className="text-flame-gradient">Modern Digital Products</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              We standardize on proven, high-performance frameworks that optimize developer velocity, runtime stability, and Google Core Web Vitals.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {TECH_CATEGORIES.map((category) => (
            <div key={category.id} className="rounded-3xl border border-[#e2eaf6] bg-[#f9fbff] p-7 sm:p-9">
              <div className="max-w-2xl mb-6">
                <h2 className="text-2xl font-extrabold text-[#0b1528]">{category.name}</h2>
                <p className="mt-1.5 text-sm sm:text-base text-slate-600">{category.description}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-2xl bg-white border border-[#e2eaf6] p-5 flex items-start justify-between gap-3"
                  >
                    <div>
                      <h3 className="text-base font-bold text-[#0b1528]">{tech.name}</h3>
                      <p className="mt-1 text-sm text-slate-600">{tech.role}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#eef4ff] px-2.5 py-0.5 text-xs font-bold text-[#002884]">
                      {tech.tier}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
