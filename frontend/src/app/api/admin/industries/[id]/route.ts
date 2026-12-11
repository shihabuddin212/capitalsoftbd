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
    return NextResponse.json({ error: "Invalid industry ID." }, { status: 400 });
  }

  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const slug = slugify(String(body?.id ?? body?.slug ?? name));
    const tagline = String(body?.tagline ?? "").trim();
    const description = String(body?.description ?? "").trim();
    const solutions = Array.isArray(body?.solutions) ? body.solutions : [];
    const impactMetric = String(body?.impactMetric ?? "").trim();
    const iconName = String(body?.iconName ?? "Building2").trim();
    const isFeatured = body?.isFeatured === false ? 0 : 1;
    const sortOrder = Number(body?.sortOrder ?? 10);

    if (!name || !slug || !description) {
      return NextResponse.json(
        { error: "Name, slug, and description are required." },
        { status: 400 }
      );
    }

    const db = getDb();
    const res = db
      .prepare(
        `UPDATE industries
         SET slug = ?, name = ?, tagline = ?, description = ?, solutions_json = ?,
             impact_metric = ?, icon_name = ?, is_featured = ?, sort_order = ?, updated_at = datetime('now')
         WHERE id = ?`
      )
      .run(
        slug,
        name,
        tagline,
        description,
        JSON.stringify(solutions),
        impactMetric,
        iconName,
        isFeatured,
        sortOrder,
        numericId
      );

    if (res.changes === 0) {
      return NextResponse.json({ error: "Industry not found." }, { status: 404 });
    }

    revalidatePublicSite();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update industry." },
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
    return NextResponse.json({ error: "Invalid industry ID." }, { status: 400 });
  }

  const db = getDb();
  const res = db.prepare("DELETE FROM industries WHERE id = ?").run(numericId);
  if (res.changes === 0) {
    return NextResponse.json({ error: "Industry not found." }, { status: 404 });
  }

  revalidatePublicSite();
  return NextResponse.json({ ok: true });
}
