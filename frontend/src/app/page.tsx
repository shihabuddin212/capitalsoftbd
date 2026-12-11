import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Star,
  ShieldCheck,
  Zap,
  Globe2,
  Terminal,
  Cpu,
  BookOpen,
  Quote,
} from "lucide-react";
import {
  IMPACT_METRICS,
  TRUST_BADGES,
  ECOSYSTEM_PARTNERS,
  DELIVERY_STEPS,
} from "@/data/site-data";
import {
  getServices,
  getIndustries,
  getCaseStudies,
  getTestimonials,
  getInsights,
} from "@/lib/content-service";
import { ServicesTabsSection } from "@/components/ServicesTabsSection";
import { TechStackSection } from "@/components/TechStackSection";
import { DynamicIcon } from "@/components/DynamicIcon";
import { CtaBanner } from "@/components/CtaBanner";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const services = getServices(false);
  const industries = getIndustries(true);
  const caseStudies = getCaseStudies();
  const testimonials = getTestimonials();
  const insights = getInsights(false);
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f7faff] to-white pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        <div className="hero-grid-pattern absolute inset-0 pointer-events-none" />
        {/* Ambient Brand Glows */}
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#00a6ff]/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-[#ff5e00]/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d6e4fa] bg-[#eef4ff] px-4 py-1.5 text-xs sm:text-sm font-bold text-[#002884]">
                <span className="flex h-2 w-2 rounded-full bg-[#ff5e00]" />
                <span>Enterprise Software &amp; AI Engineering • Dhaka &amp; Global</span>
              </div>

              <h1 className="text-3xl sm:text-5xl xl:text-[56px] font-extrabold tracking-tight text-[#0b1528] leading-[1.12]">
                Engineering{" "}
                <span className="text-brand-gradient">Future-Ready Software</span>,{" "}
                AI Systems &amp;{" "}
                <span className="text-flame-gradient">Dedicated Teams</span>
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-2xl">
                <strong className="text-[#0b1528] font-semibold">Capital Soft BD</strong> helps startups, SMEs, and global enterprises design, build, and scale SEO-optimized web platforms, resilient Node.js backends, mobile apps, and AI-powered enterprise systems.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-7 py-4 text-sm sm:text-base font-bold text-white shadow-[0_12px_28px_rgba(0,98,230,0.3)] hover:shadow-[0_14px_32px_rgba(255,94,0,0.32)] hover:brightness-110 transition-all min-h-[48px]"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-4 text-sm sm:text-base font-bold text-[#0b1528] hover:border-[#0062e6] hover:text-[#0062e6] transition-all min-h-[48px]"
                >
                  <span>Explore Case Studies</span>
                </Link>
              </div>

              {/* Quick Trust Pills */}
              <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0062e6]" /> SEO &amp; Core Web Vitals Tuned
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#ff5e00]" /> Node.js &amp; Cloud-Native Ready
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0062e6]" /> 100% IP Ownership
                </span>
              </div>
            </div>

            {/* Hero Right Visual — Architecture & Delivery Command Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-[#060e24] p-6 sm:p-8 text-white shadow-[0_24px_60px_rgba(0,40,132,0.24)] border border-white/15">
                {/* Floating pixel motif mirroring Capital Soft BD logo */}
                <div className="absolute -top-3 right-6 flex gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-[#00a6ff] shadow-md" />
                  <span className="h-3 w-3 rounded-sm bg-[#ffa800] shadow-md" />
                  <span className="h-3 w-3 rounded-sm bg-[#ff5e00] shadow-md" />
                </div>

                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient">
                      <Terminal className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#00a6ff]">
                        Engineering Velocity
                      </p>
                      <p className="text-sm font-bold text-white">Capital Soft BD Core</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    99.98% SLA
                  </span>
                </div>

                {/* Live Capability Highlights */}
                <div className="grid grid-cols-2 gap-3.5 mb-5">
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                    <p className="text-xs text-slate-300">SEO Lighthouse</p>
                    <p className="mt-1 text-2xl font-extrabold font-mono text-[#00a6ff]">
                      98<span className="text-sm text-slate-400">/100</span>
                    </p>
                    <p className="mt-1 text-[11px] text-emerald-300">SSR + JSON-LD Ready</p>
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                    <p className="text-xs text-slate-300">API Latency</p>
                    <p className="mt-1 text-2xl font-extrabold font-mono text-[#ffa800]">
                      &lt;45<span className="text-sm text-slate-400">ms</span>
                    </p>
                    <p className="mt-1 text-[11px] text-slate-300">Clustered Node.js</p>
                  </div>
                </div>

                {/* Layered Phased Delivery Readiness */}
                <div className="space-y-3 rounded-2xl bg-[#0c193a] border border-white/10 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Full-Stack Delivery Architecture
                  </p>
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="flex items-center gap-2 text-slate-200">
                      <Globe2 className="h-4 w-4 text-[#00a6ff]" /> Responsive Web + SEO Layer
                    </span>
                    <span className="font-mono text-xs text-emerald-300 font-semibold">LIVE READY</span>
                  </div>
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="flex items-center gap-2 text-slate-200">
                      <Cpu className="h-4 w-4 text-[#ffa800]" /> Node.js API &amp; Admin Core
                    </span>
                    <span className="font-mono text-xs text-[#ffa800] font-semibold">MODULAR</span>
                  </div>
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="flex items-center gap-2 text-slate-200">
                      <ShieldCheck className="h-4 w-4 text-[#00a6ff]" /> 30GB VPS / Cloud Tuned
                    </span>
                    <span className="font-mono text-xs text-sky-300 font-semibold">STANDALONE</span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between text-xs text-slate-300">
                  <span>Next.js • Node.js • TypeScript • AI</span>
                  <Link
                    href="/technologies"
                    className="font-bold text-[#ffa800] hover:text-white transition-colors"
                  >
                    View Stack →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMPACT METRICS & TRUST MARKERS */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {IMPACT_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-[#e2eaf6] bg-[#f9fbff] p-5 sm:p-6 hover:border-[#0062e6]/40 transition-colors"
              >
                <p
                  className={`text-3xl sm:text-4xl font-extrabold font-mono tracking-tight ${
                    idx % 2 === 0 ? "text-[#002884]" : "text-[#ff5e00]"
                  }`}
                >
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm sm:text-base font-bold text-[#0b1528]">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-slate-500">{metric.sub}</p>
              </div>
            ))}
          </div>

          {/* Quality & Partner Ecosystem Strip */}
          <div className="mt-10 rounded-2xl border border-[#e2eaf6] bg-white p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-7 border-b border-slate-100">
              {TRUST_BADGES.map((badge) => (
                <div key={badge.title} className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eef4ff] text-[#0062e6]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0b1528]">{badge.title}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{badge.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 shrink-0">
                Trusted by Growing Teams Across
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {ECOSYSTEM_PARTNERS.map((partner) => (
                  <span
                    key={partner}
                    className="text-sm font-extrabold tracking-tight text-slate-400 hover:text-[#002884] transition-colors"
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SERVICES & ENGAGEMENT MODELS */}
      <ServicesTabsSection services={services} />

      {/* 4. 4-STEP DELIVERY BLUEPRINT */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-14">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff2e8] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ff5e00]">
              <Zap className="h-3.5 w-3.5" /> Transparent Execution
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0b1528]">
              From Concept to Production in{" "}
              <span className="text-brand-gradient">Four Predictable Steps</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600">
              Every milestone is backed by written technical specs, clean repositories, and visible sprint demos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DELIVERY_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-[#e2eaf6] bg-[#f9fbff] p-6 sm:p-7 hover:bg-white hover:shadow-lg transition-all"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl font-mono text-lg font-extrabold text-white shadow-md ${
                    idx % 2 === 0 ? "bg-brand-gradient" : "bg-brand-flame"
                  }`}
                >
                  {item.step}
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0b1528] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES WE EMPOWER */}
      <section className="py-16 sm:py-24 bg-[#f5f8ff] border-t border-[#e2eaf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6effe] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#002884]">
                Industry Verticals
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0b1528]">
                Domain Expertise Across{" "}
                <span className="text-flame-gradient">High-Growth Sectors</span>
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600">
                Compliance-ready engineering tailored to finance, healthcare, commerce, logistics, and B2B SaaS.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0062e6] hover:text-[#ff5e00] transition-colors self-start md:self-auto"
            >
              Explore All Industries <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind) => (
              <Link
                key={ind.id}
                href={`/industries#${ind.id}`}
                className="group rounded-2xl bg-white p-7 border border-[#e2eaf6] hover:border-[#0062e6]/50 hover:shadow-[0_14px_34px_rgba(0,40,132,0.08)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef4ff] text-[#002884] group-hover:bg-brand-gradient group-hover:text-white transition-colors">
                      <DynamicIcon name={ind.iconName} className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[#fff2e8] px-3 py-1 text-xs font-bold text-[#ff5e00]">
                      {ind.impactMetric}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0b1528] group-hover:text-[#002884]">
                    {ind.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {ind.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {ind.solutions.map((sol) => (
                    <span
                      key={sol}
                      className="rounded-md bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {sol}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TECHNOLOGY STACK MATRIX */}
      <TechStackSection />

      {/* 7. FEATURED CASE STUDIES */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6effe] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#002884]">
                Proven Results
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0b1528]">
                Selected <span className="text-brand-gradient">Engineering Case Studies</span>
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600">
                Measurable impact across latency reduction, organic SEO growth, and automated enterprise operations.
              </p>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0062e6] hover:text-[#ff5e00] transition-colors self-start md:self-auto"
            >
              View All Case Studies <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {caseStudies.map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-[#e2eaf6] bg-[#f9fbff] overflow-hidden hover:bg-white hover:shadow-[0_20px_48px_rgba(0,40,132,0.1)] transition-all duration-300"
              >
                <div>
                  <div
                    className={`h-2 w-full ${
                      cs.accent === "blue" ? "bg-brand-gradient" : "bg-brand-flame"
                    }`}
                  />
                  <div className="p-7">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                      <span className="text-[#0062e6]">{cs.industry}</span>
                      <span>{cs.duration}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-extrabold text-[#0b1528] group-hover:text-[#002884] leading-snug">
                      {cs.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {cs.summary}
                    </p>

                    {/* Metrics */}
                    <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl bg-white border border-[#e2eaf6] p-3.5">
                      {cs.results.map((r) => (
                        <div key={r.label}>
                          <p
                            className={`text-lg font-extrabold font-mono ${
                              cs.accent === "blue" ? "text-[#002884]" : "text-[#ff5e00]"
                            }`}
                          >
                            {r.metric}
                          </p>
                          <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
                            {r.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-2 flex items-center justify-between border-t border-slate-100/80">
                  <div className="flex flex-wrap gap-1.5">
                    {cs.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white border border-[#e2eaf6] px-2 py-0.5 text-[11px] font-semibold text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0062e6] group-hover:text-[#ff5e00]">
                    Details <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <section id="testimonials" className="scroll-mt-24 py-16 sm:py-24 bg-[#f5f8ff] border-y border-[#e2eaf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#dce6f7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#002884]">
                Client Feedback
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0b1528]">
                Why Technology Leaders Choose{" "}
                <span className="text-brand-gradient">Capital Soft BD</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-4 rounded-2xl bg-white border border-[#dce6f7] px-5 py-3.5 shadow-sm self-start md:self-auto">
              <div>
                <div className="flex items-center gap-1 text-[#ffa800]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-1 text-xs font-semibold text-slate-600">
                  5.0 / 5.0 Average Partner Rating
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl bg-white p-7 border border-[#e2eaf6] shadow-sm"
              >
                <div>
                  <Quote className="h-8 w-8 text-[#0062e6]/25 mb-4" />
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#0b1528]">{item.author}</p>
                    <p className="text-xs text-slate-500">
                      {item.role}, {item.company}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#f5f8ff] px-2.5 py-1 text-[11px] font-semibold text-[#002884]">
                    {item.region}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. INSIGHTS & ENGINEERING BLOG */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff2e8] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ff5e00]">
                <BookOpen className="h-3.5 w-3.5" /> Engineering Insights
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0b1528]">
                Perspectives From Our Architects
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0062e6] hover:text-[#ff5e00] transition-colors self-start md:self-auto"
            >
              Read All Articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {insights.map((post) => (
              <Link
                key={post.slug}
                href={`/insights/${post.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#e2eaf6] bg-[#f9fbff] p-7 hover:bg-white hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#0062e6] mb-3">
                    <span>{post.category}</span>
                    <span className="text-slate-500 font-medium">{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0b1528] group-hover:text-[#002884] leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{post.publishedAt}</span>
                  <span className="text-[#0062e6] group-hover:text-[#ff5e00] inline-flex items-center gap-1">
                    Read More <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CTA BANNER */}
      <CtaBanner />
    </>
  );
}
