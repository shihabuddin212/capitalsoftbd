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
    return NextResponse.json({ error: "Invalid product ID." }, { status: 400 });
  }

  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const slug = slugify(String(body?.id ?? body?.slug ?? name));
    const category = String(body?.category ?? "Fintech").trim();
    const tagline = String(body?.tagline ?? "").trim();
    const description = String(body?.description ?? "").trim();
    const highlights = Array.isArray(body?.highlights) ? body.highlights : [];
    const accent = body?.accent === "orange" ? "orange" : "blue";
    const sortOrder = Number(body?.sortOrder ?? 10);

    if (!name || !slug || !description) {
      return NextResponse.json(
        { error: "Product name, slug, and description are required." },
        { status: 400 }
      );
    }

    const db = getDb();
    const res = db
      .prepare(
        `UPDATE products
         SET slug = ?, name = ?, category = ?, tagline = ?, description = ?,
             highlights_json = ?, accent = ?, sort_order = ?, updated_at = datetime('now')
         WHERE id = ?`
      )
      .run(
        slug,
        name,
        category,
        tagline,
        description,
        JSON.stringify(highlights),
        accent,
        sortOrder,
        numericId
      );

    if (res.changes === 0) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    revalidatePublicSite();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update product." },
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
    return NextResponse.json({ error: "Invalid product ID." }, { status: 400 });
  }

  const db = getDb();
  const res = db.prepare("DELETE FROM products WHERE id = ?").run(numericId);
  if (res.changes === 0) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  revalidatePublicSite();
  return NextResponse.json({ ok: true });
}
