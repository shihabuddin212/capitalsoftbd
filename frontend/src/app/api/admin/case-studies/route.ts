import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getCaseStudies, revalidatePublicSite, slugify } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  return NextResponse.json({ items: getCaseStudies() });
}

export async function POST(req: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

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
    const info = db
      .prepare(
        `INSERT INTO case_studies (
          slug, title, client_region, industry, duration, summary, challenge, solution,
          results_json, stack_json, accent, sort_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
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
        sortOrder
      );

    revalidatePublicSite([`/case-studies/${slug}`]);
    return NextResponse.json({ ok: true, id: Number(info.lastInsertRowid) }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create case study." },
      { status: 400 }
    );
  }
}
