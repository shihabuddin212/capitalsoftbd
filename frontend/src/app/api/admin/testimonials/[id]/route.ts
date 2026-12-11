import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { revalidatePublicSite } from "@/lib/content-service";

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
    return NextResponse.json({ error: "Invalid testimonial ID." }, { status: 400 });
  }

  try {
    const body = await req.json();
    const quote = String(body?.quote ?? "").trim();
    const author = String(body?.author ?? "").trim();
    const role = String(body?.role ?? "").trim();
    const company = String(body?.company ?? "").trim();
    const region = String(body?.region ?? "").trim();
    const rating = Math.min(5, Math.max(1, Number(body?.rating ?? 5)));
    const projectType = String(body?.projectType ?? "").trim();
    const sortOrder = Number(body?.sortOrder ?? 10);

    if (!quote || !author || !company) {
      return NextResponse.json(
        { error: "Quote, author, and company are required." },
        { status: 400 }
      );
    }

    const db = getDb();
    const res = db
      .prepare(
        `UPDATE testimonials
         SET quote = ?, author = ?, role = ?, company = ?, region = ?, rating = ?,
             project_type = ?, sort_order = ?, updated_at = datetime('now')
         WHERE id = ?`
      )
      .run(quote, author, role, company, region, rating, projectType, sortOrder, numericId);

    if (res.changes === 0) {
      return NextResponse.json({ error: "Testimonial not found." }, { status: 404 });
    }

    revalidatePublicSite();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update testimonial." },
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
    return NextResponse.json({ error: "Invalid testimonial ID." }, { status: 400 });
  }

  const db = getDb();
  const res = db.prepare("DELETE FROM testimonials WHERE id = ?").run(numericId);
  if (res.changes === 0) {
    return NextResponse.json({ error: "Testimonial not found." }, { status: 404 });
  }

  revalidatePublicSite();
  return NextResponse.json({ ok: true });
}
