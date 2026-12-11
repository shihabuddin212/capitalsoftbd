import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getTestimonials, revalidatePublicSite } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  return NextResponse.json({ items: getTestimonials() });
}

export async function POST(req: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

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
    const info = db
      .prepare(
        `INSERT INTO testimonials (quote, author, role, company, region, rating, project_type, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(quote, author, role, company, region, rating, projectType, sortOrder);

    revalidatePublicSite();
    return NextResponse.json({ ok: true, id: Number(info.lastInsertRowid) }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create testimonial." },
      { status: 400 }
    );
  }
}
