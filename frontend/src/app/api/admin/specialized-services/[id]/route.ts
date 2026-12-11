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
    return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
  }

  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const slug = slugify(String(body?.id ?? body?.slug ?? name));
    const category =
      body?.category === "Enterprise Focused" ? "Enterprise Focused" : "Top Services";
    const summary = String(body?.summary ?? "").trim();
    const href = String(body?.href ?? "/services").trim() || "/services";
    const sortOrder = Number(body?.sortOrder ?? 15);

    if (!name || !slug || !summary) {
      return NextResponse.json(
        { error: "Name and summary are required." },
        { status: 400 }
      );
    }

    const db = getDb();
    const res = db
      .prepare(
        `UPDATE specialized_services
         SET slug = ?, name = ?, category = ?, summary = ?, href = ?, sort_order = ?, updated_at = datetime('now')
         WHERE id = ?`
      )
      .run(slug, name, category, summary, href, sortOrder, numericId);

    if (res.changes === 0) {
      return NextResponse.json({ error: "Item not found." }, { status: 404 });
    }

    revalidatePublicSite();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update item." },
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
    return NextResponse.json({ error: "Invalid ID." }, { status: 400 });
  }

  const db = getDb();
  const res = db.prepare("DELETE FROM specialized_services WHERE id = ?").run(numericId);
  if (res.changes === 0) {
    return NextResponse.json({ error: "Item not found." }, { status: 404 });
  }

  revalidatePublicSite();
  return NextResponse.json({ ok: true });
}
