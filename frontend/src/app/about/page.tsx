import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, ShieldCheck, Sparkles, Users } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { IMPACT_METRICS } from "@/data/site-data";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata = buildMetadata({
  title: "About Capital Soft BD",
  description:
    "Learn about Capital Soft BD—our engineering culture in Dhaka, full-cycle software delivery methodology, security standards, and global client partnerships.",
  path: "/about",
});

const VALUES = [
  {
    icon: Sparkles,
    title: "Engineering Craftsmanship",
    desc: "Clean TypeScript contracts, peer-reviewed pull requests, and maintainable systems built to outlast trends.",
  },
  {
    icon: ShieldCheck,
    title: "Security & IP Integrity",
    desc: "OWASP-aligned coding standards, strict secret management, and 100% client ownership of every line of code.",
  },
  {
    icon: Users,
    title: "Transparent Collaboration",
    desc: "Direct access to the engineers building your product—weekly demos, clear sprint metrics, zero surprises.",
  },
  {
    icon: Globe2,
    title: "Global Standards from Dhaka",
    desc: "Combining Bangladesh's deep engineering talent pool with enterprise delivery rigor for local and international clients.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#060e24] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00a6ff]">
              About Capital Soft BD
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              A Software Engineering Partner Built for{" "}
              <span className="text-flame-gradient">Long-Term Velocity</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Headquartered in Dhaka, Bangladesh, Capital Soft BD unites full-stack architects, Node.js backend specialists, AI engineers, and UI/UX designers to build software that powers ambitious businesses worldwide.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {IMPACT_METRICS.map((m, idx) => (
              <div key={m.label} className="rounded-2xl border border-[#e2eaf6] bg-[#f9fbff] p-6">
                <p
                  className={`text-3xl sm:text-4xl font-extrabold font-mono ${
                    idx % 2 === 0 ? "text-[#002884]" : "text-[#ff5e00]"
                  }`}
                >
                  {m.value}
                </p>
                <p className="mt-1.5 text-sm font-bold text-[#0b1528]">{m.label}</p>
                <p className="mt-1 text-xs text-slate-500">{m.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1528]">
                Why Organizations Partner With Us
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Great software requires more than writing code—it demands understanding search visibility, unit economics, deployment constraints, and operational workflows. Whether deploying a lean 30GB VPS architecture or scaling enterprise cloud clusters, we take ownership from discovery through post-launch evolution.
              </p>
              <ul className="space-y-2.5 pt-2">
                {[
                  "SEO-first SSR architecture & Core Web Vitals optimization",
                  "Modular Node.js APIs ready for Admin Dashboards & mobile apps",
                  "Dedicated engineers aligned with your time zone and sprint cadence",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm font-semibold text-slate-800">
                    <CheckCircle2 className="h-4 w-4 text-[#0062e6] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-bold text-white"
                >
                  Talk With Our Leadership Team <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {VALUES.map((v) => {
                const Icon = v.icon;
                return (
                  <div key={v.title} className="rounded-2xl border border-[#e2eaf6] bg-[#f9fbff] p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef4ff] text-[#0062e6] mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0b1528]">{v.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{v.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
            <div id="careers" className="scroll-mt-28 rounded-2xl border border-[#e2eaf6] bg-[#f9fbff] p-7">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0062e6]">
                Careers at Capital Soft BD
              </span>
              <h3 className="mt-2 text-xl font-extrabold text-[#0b1528]">
                Join Our Dhaka &amp; Remote Engineering Pods
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                We hire senior TypeScript, Next.js, Node.js, AI, and QA engineers who care deeply about clean architecture and measurable client outcomes.
              </p>
              <Link
                href="/contact?topic=careers"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#002884] hover:text-[#ff5e00]"
              >
                Explore Open Roles <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div id="partners" className="scroll-mt-28 rounded-2xl border border-[#e2eaf6] bg-[#f9fbff] p-7">
              <span className="text-xs font-bold uppercase tracking-wider text-[#ff5e00]">
                Partner Ecosystem
              </span>
              <h3 className="mt-2 text-xl font-extrabold text-[#0b1528]">
                Technology &amp; Solution Partnerships
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                We collaborate with cloud providers, enterprise platforms, and regional consulting firms to deliver high-velocity software transformation.
              </p>
              <Link
                href="/contact?topic=partnership"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#002884] hover:text-[#ff5e00]"
              >
                Join as Partner <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div id="sustainability" className="scroll-mt-28 rounded-2xl border border-[#e2eaf6] bg-[#f9fbff] p-7">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0062e6]">
                Sustainability &amp; Green Compute
              </span>
              <h3 className="mt-2 text-xl font-extrabold text-[#0b1528]">
                Energy-Efficient Software Architecture
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Lean VPS deployments, optimized database queries, and server-side caching reduce unnecessary cloud compute overhead while improving user speed.
              </p>
            </div>

            <div id="investor-relations" className="scroll-mt-28 rounded-2xl border border-[#e2eaf6] bg-[#f9fbff] p-7">
              <span className="text-xs font-bold uppercase tracking-wider text-[#ff5e00]">
                Investor Relations &amp; Governance
              </span>
              <h3 className="mt-2 text-xl font-extrabold text-[#0b1528]">
                Transparent Growth &amp; Enterprise Compliance
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Operating from Banani, Dhaka with global enterprise partnerships, strict SDLC auditing, and sustainable multi-year client retention.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
