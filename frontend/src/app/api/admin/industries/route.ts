import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getIndustries, revalidatePublicSite, slugify } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  return NextResponse.json({ items: getIndustries(false) });
}

export async function POST(req: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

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
    const info = db
      .prepare(
        `INSERT INTO industries (slug, name, tagline, description, solutions_json, impact_metric, icon_name, is_featured, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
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
        sortOrder
      );

    revalidatePublicSite();
    return NextResponse.json({ ok: true, id: Number(info.lastInsertRowid) }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create industry." },
      { status: 400 }
    );
  }
}
