import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getInsights } from "@/lib/content-service";
import { buildMetadata } from "@/lib/seo";
import { CtaBanner } from "@/components/CtaBanner";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Engineering Insights & Tech Blog",
  description:
    "Technical guides from Capital Soft BD on Next.js SEO architecture, running Node.js on VPS servers, and phased enterprise software delivery.",
  path: "/insights",
});

export default function InsightsPage() {
  const insights = getInsights(false);
  return (
    <>
      <section className="bg-[#060e24] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00a6ff]">
              Engineering Insights
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">
              Architecture Notes &amp;{" "}
              <span className="text-flame-gradient">Technical Guides</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Practical lessons from our engineering teams on SEO-first web apps, Node.js performance, DevOps, and AI product delivery.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-7">
          {insights.map((post) => (
            <Link
              key={post.slug}
              href={`/insights/${post.slug}`}
              className="group flex flex-col justify-between rounded-3xl border border-[#e2eaf6] bg-[#f9fbff] p-7 hover:bg-white hover:shadow-xl transition-all"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-[#0062e6] mb-3">
                  <span>{post.category}</span>
                  <span className="text-slate-500 font-medium">{post.readTime}</span>
                </div>
                <h2 className="text-xl font-extrabold text-[#0b1528] group-hover:text-[#002884] leading-snug">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>{post.publishedAt}</span>
                <span className="inline-flex items-center gap-1 text-[#0062e6] group-hover:text-[#ff5e00]">
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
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
