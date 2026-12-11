import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getDb } from "@/lib/db";
import {
  getSpecializedServices,
  revalidatePublicSite,
  slugify,
} from "@/lib/content-service";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  return NextResponse.json({ items: getSpecializedServices() });
}

export async function POST(req: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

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
    const info = db
      .prepare(
        `INSERT INTO specialized_services (slug, name, category, summary, href, sort_order)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(slug, name, category, summary, href, sortOrder);

    revalidatePublicSite();
    return NextResponse.json({ ok: true, id: Number(info.lastInsertRowid) }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create item." },
      { status: 400 }
    );
  }
}
