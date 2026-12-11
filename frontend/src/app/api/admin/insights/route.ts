import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getInsights, revalidatePublicSite, slugify } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  return NextResponse.json({ items: getInsights(true) });
}

export async function POST(req: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const body = await req.json();
    const title = String(body?.title ?? "").trim();
    const slug = slugify(String(body?.slug ?? title));
    const category = String(body?.category ?? "Engineering").trim();
    const readTime = String(body?.readTime ?? "5 min read").trim();
    const publishedAt =
      String(body?.publishedAt ?? "").trim() || new Date().toISOString().slice(0, 10);
    const excerpt = String(body?.excerpt ?? "").trim();
    const author = String(body?.author ?? "Capital Soft BD Engineering").trim();
    const authorRole = String(body?.authorRole ?? "Architecture Team").trim();
    const content = Array.isArray(body?.content) ? body.content : [];
    const status = body?.status === "draft" ? "draft" : "published";

    if (!title || !slug || !excerpt) {
      return NextResponse.json(
        { error: "Title, slug, and excerpt are required." },
        { status: 400 }
      );
    }

    const db = getDb();
    const info = db
      .prepare(
        `INSERT INTO insights (
          slug, title, category, read_time, published_at, excerpt, author, author_role, content_json, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        slug,
        title,
        category,
        readTime,
        publishedAt,
        excerpt,
        author,
        authorRole,
        JSON.stringify(content),
        status
      );

    revalidatePublicSite([`/insights/${slug}`]);
    return NextResponse.json({ ok: true, id: Number(info.lastInsertRowid) }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to publish post." },
      { status: 400 }
    );
  }
}
