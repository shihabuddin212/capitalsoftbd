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
    return NextResponse.json({ error: "Invalid service ID." }, { status: 400 });
  }

  try {
    const body = await req.json();
    const title = String(body?.title ?? "").trim();
    const shortTitle = String(body?.shortTitle ?? title).trim();
    const slug = slugify(String(body?.slug ?? title));
    const category = String(body?.category ?? "Engineering").trim();
    const accent = body?.accent === "orange" ? "orange" : "blue";
    const iconName = String(body?.iconName ?? "Code2").trim();
    const summary = String(body?.summary ?? "").trim();
    const heroPitch = String(body?.heroPitch ?? summary).trim();
    const deliverables = Array.isArray(body?.deliverables) ? body.deliverables : [];
    const technologies = Array.isArray(body?.technologies) ? body.technologies : [];
    const outcomes = Array.isArray(body?.outcomes) ? body.outcomes : [];
    const faqs = Array.isArray(body?.faqs) ? body.faqs : [];
    const sortOrder = Number(body?.sortOrder ?? 10);
    const isPublished = body?.isPublished === false ? 0 : 1;

    if (!title || !slug || !summary) {
      return NextResponse.json(
        { error: "Title, slug, and summary are required." },
        { status: 400 }
      );
    }

    const db = getDb();
    const res = db
      .prepare(
        `UPDATE services SET
          slug = ?, title = ?, short_title = ?, category = ?, accent = ?, icon_name = ?,
          summary = ?, hero_pitch = ?, deliverables_json = ?, technologies_json = ?,
          outcomes_json = ?, faqs_json = ?, sort_order = ?, is_published = ?, updated_at = datetime('now')
        WHERE id = ?`
      )
      .run(
        slug,
        title,
        shortTitle,
        category,
        accent,
        iconName,
        summary,
        heroPitch,
        JSON.stringify(deliverables),
        JSON.stringify(technologies),
        JSON.stringify(outcomes),
        JSON.stringify(faqs),
        sortOrder,
        isPublished,
        numericId
      );

    if (res.changes === 0) {
      return NextResponse.json({ error: "Service not found." }, { status: 404 });
    }

    revalidatePublicSite([`/services/${slug}`]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update service." },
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
    return NextResponse.json({ error: "Invalid service ID." }, { status: 400 });
  }

  const db = getDb();
  const res = db.prepare("DELETE FROM services WHERE id = ?").run(numericId);
  if (res.changes === 0) {
    return NextResponse.json({ error: "Service not found." }, { status: 404 });
  }

  revalidatePublicSite();
  return NextResponse.json({ ok: true });
}
