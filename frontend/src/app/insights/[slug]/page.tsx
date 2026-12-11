import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getInsightBySlug } from "@/lib/content-service";
import { buildMetadata } from "@/lib/seo";
import { CtaBanner } from "@/components/CtaBanner";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsightBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/insights/${post.slug}`,
    type: "article",
  });
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsightBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <article className="py-12 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0062e6] hover:text-[#ff5e00] mb-8"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Engineering Insights
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#ff5e00]">
            <span>{post.category}</span>
            <span>•</span>
            <span className="text-slate-500">{post.readTime}</span>
            <span>•</span>
            <span className="text-slate-500">{post.publishedAt}</span>
          </div>

          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0b1528] leading-tight">
            {post.title}
          </h1>

          <div className="mt-5 pb-8 border-b border-slate-200 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-brand-gradient text-white flex items-center justify-center font-bold text-sm">
              CS
            </div>
            <div>
              <p className="text-sm font-bold text-[#0b1528]">{post.author}</p>
              <p className="text-xs text-slate-500">{post.authorRole}</p>
            </div>
          </div>

          <div className="mt-8 space-y-6 text-base sm:text-lg text-slate-700 leading-relaxed">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </article>

      <CtaBanner />
    </>
  );
}
