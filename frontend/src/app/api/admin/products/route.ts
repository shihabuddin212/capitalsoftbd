import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getProducts, revalidatePublicSite, slugify } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  return NextResponse.json({ items: getProducts() });
}

export async function POST(req: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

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
    const info = db
      .prepare(
        `INSERT INTO products (slug, name, category, tagline, description, highlights_json, accent, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        slug,
        name,
        category,
        tagline,
        description,
        JSON.stringify(highlights),
        accent,
        sortOrder
      );

    revalidatePublicSite();
    return NextResponse.json({ ok: true, id: Number(info.lastInsertRowid) }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create product." },
      { status: 400 }
    );
  }
}
