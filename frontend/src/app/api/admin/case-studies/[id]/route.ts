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
    return NextResponse.json({ error: "Invalid case study ID." }, { status: 400 });
  }

  try {
    const body = await req.json();
    const title = String(body?.title ?? "").trim();
    const slug = slugify(String(body?.slug ?? title));
    const clientRegion = String(body?.clientRegion ?? "").trim();
    const industry = String(body?.industry ?? "").trim();
    const duration = String(body?.duration ?? "").trim();
    const summary = String(body?.summary ?? "").trim();
    const challenge = String(body?.challenge ?? "").trim();
    const solution = String(body?.solution ?? "").trim();
    const results = Array.isArray(body?.results) ? body.results : [];
    const stack = Array.isArray(body?.stack) ? body.stack : [];
    const accent = body?.accent === "orange" ? "orange" : "blue";
    const sortOrder = Number(body?.sortOrder ?? 10);

    if (!title || !slug || !summary) {
      return NextResponse.json(
        { error: "Title, slug, and summary are required." },
        { status: 400 }
      );
    }

    const db = getDb();
    const res = db
      .prepare(
        `UPDATE case_studies SET
          slug = ?, title = ?, client_region = ?, industry = ?, duration = ?,
          summary = ?, challenge = ?, solution = ?, results_json = ?, stack_json = ?,
          accent = ?, sort_order = ?, updated_at = datetime('now')
        WHERE id = ?`
      )
      .run(
        slug,
        title,
        clientRegion,
        industry,
        duration,
        summary,
        challenge,
        solution,
        JSON.stringify(results),
        JSON.stringify(stack),
        accent,
        sortOrder,
        numericId
      );

    if (res.changes === 0) {
      return NextResponse.json({ error: "Case study not found." }, { status: 404 });
    }

    revalidatePublicSite([`/case-studies/${slug}`]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update case study." },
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
    return NextResponse.json({ error: "Invalid case study ID." }, { status: 400 });
  }

  const db = getDb();
  const res = db.prepare("DELETE FROM case_studies WHERE id = ?").run(numericId);
  if (res.changes === 0) {
    return NextResponse.json({ error: "Case study not found." }, { status: 404 });
  }

  revalidatePublicSite();
  return NextResponse.json({ ok: true });
}
