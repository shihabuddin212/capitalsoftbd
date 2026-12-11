import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { revalidatePublicSite, slugify } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
  }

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
    const res = db
      .prepare(
        `UPDATE insights SET
          slug = ?, title = ?, category = ?, read_time = ?, published_at = ?,
          excerpt = ?, author = ?, author_role = ?, content_json = ?, status = ?,
          updated_at = datetime('now')
        WHERE id = ?`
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
        status,
        numericId
      );

    if (res.changes === 0) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    revalidatePublicSite([`/insights/${slug}`]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update post." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
  }

  const db = getDb();
  const res = db.prepare("DELETE FROM insights WHERE id = ?").run(numericId);
  if (res.changes === 0) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }

  revalidatePublicSite();
  return NextResponse.json({ ok: true });
}
