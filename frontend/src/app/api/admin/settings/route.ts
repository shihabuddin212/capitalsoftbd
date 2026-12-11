import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getDb, hashPassword, verifyPassword } from "@/lib/db";
import { getSiteSettings, updateSiteSettings } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  return NextResponse.json({ settings: getSiteSettings() });
}

export async function PUT(req: Request) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  try {
    const body = await req.json();

    if (body?.passwordUpdate) {
      const currentPassword = String(body.passwordUpdate.currentPassword ?? "");
      const newPassword = String(body.passwordUpdate.newPassword ?? "");
      if (!currentPassword || newPassword.length < 6) {
        return NextResponse.json(
          { error: "Current password and a new password (min 6 chars) are required." },
          { status: 400 }
        );
      }
      const db = getDb();
      const user = db
        .prepare("SELECT id, password_hash FROM admin_users WHERE id = ?")
        .get(session.userId) as { id: number; password_hash: string } | undefined;

      if (!user || !verifyPassword(currentPassword, user.password_hash)) {
        return NextResponse.json(
          { error: "Current password is incorrect." },
          { status: 400 }
        );
      }

      db.prepare(
        "UPDATE admin_users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?"
      ).run(hashPassword(newPassword), user.id);

      return NextResponse.json({ ok: true, passwordUpdated: true });
    }

    const updated = updateSiteSettings({
      name: body?.name,
      legalName: body?.legalName,
      tagline: body?.tagline,
      announcementText: body?.announcementText,
      email: body?.email,
      salesEmail: body?.salesEmail,
      phone: body?.phone,
      whatsappUrl: body?.whatsappUrl,
      location: body?.location,
      linkedinUrl: body?.linkedinUrl,
      twitterUrl: body?.twitterUrl,
      youtubeUrl: body?.youtubeUrl,
      facebookUrl: body?.facebookUrl,
    });

    return NextResponse.json({ ok: true, settings: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update settings." }, { status: 400 });
  }
}
