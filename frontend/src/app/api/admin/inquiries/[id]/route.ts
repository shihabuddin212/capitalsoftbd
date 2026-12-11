import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

const ALLOWED_STATUSES = new Set(["new", "in_review", "contacted", "archived"]);

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "Invalid inquiry ID." }, { status: 400 });
  }

  try {
    const body = await req.json();
    const status = body?.status ? String(body.status).trim() : undefined;
    const adminNotes =
      body?.adminNotes !== undefined ? String(body.adminNotes) : undefined;

    if (status && !ALLOWED_STATUSES.has(status)) {
      return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
    }

    const db = getDb();
    const existing = db
      .prepare("SELECT id, status, admin_notes FROM inquiries WHERE id = ?")
      .get(numericId) as { id: number; status: string; admin_notes: string } | undefined;

    if (!existing) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }

    db.prepare(
      "UPDATE inquiries SET status = ?, admin_notes = ?, updated_at = datetime('now') WHERE id = ?"
    ).run(
      status ?? existing.status,
      adminNotes ?? existing.admin_notes,
      numericId
    );

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to update inquiry." }, { status: 400 });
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
    return NextResponse.json({ error: "Invalid inquiry ID." }, { status: 400 });
  }

  const db = getDb();
  const res = db.prepare("DELETE FROM inquiries WHERE id = ?").run(numericId);
  if (res.changes === 0) {
    return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
