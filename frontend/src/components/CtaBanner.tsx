import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

interface CtaBannerProps {
  title?: string;
  subtitle?: string;
  primaryText?: string;
  primaryHref?: string;
  secondaryText?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  title = "Ready to Accelerate Your Product Roadmap?",
  subtitle = "Partner with Capital Soft BD for senior full-stack squads, custom Node.js platforms, or an SEO-first web transformation.",
  primaryText = "Schedule a Discovery Call",
  primaryHref = "/contact",
  secondaryText = "Explore Case Studies",
  secondaryHref = "/case-studies",
}: CtaBannerProps) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#060e24] px-6 py-12 sm:px-12 sm:py-16 shadow-2xl border border-white/10">
          {/* Ambient Brand Glows */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#0066ee]/35 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#ff5e00]/30 blur-3xl" />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#ffa800] mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Free Architecture &amp; Scope Consultation</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                {subtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 shrink-0">
              <Link
                href={primaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-flame px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_10px_25px_rgba(255,94,0,0.35)] hover:brightness-110 transition-all"
              >
                <span>{primaryText}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/15 transition-all"
              >
                <span>{secondaryText}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
