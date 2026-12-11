import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getSiteSettings } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const company = String(body?.company ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const service = String(body?.service ?? "").trim();
    const engagement = String(body?.engagement ?? "").trim();
    const budget = String(body?.budget ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      return NextResponse.json(
        { error: "Please provide a valid name, email address, and project summary." },
        { status: 400 }
      );
    }

    const backendUrl = process.env.BACKEND_API_URL?.replace(/\/+$/, "");
    if (backendUrl) {
      try {
        const upstream = await fetch(`${backendUrl}/api/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(2500),
        });
        if (upstream.ok) {
          const data = await upstream.json();
          return NextResponse.json(data, { status: upstream.status });
        }
      } catch {
        // Backend server not running separately; fall back to shared SQLite DB below
      }
    }

    const referenceId = `CSBD-${Date.now().toString(36).toUpperCase()}`;
    const db = getDb();

    db.prepare(
      `INSERT INTO inquiries (
        reference_id, name, email, company, phone, service, engagement, budget, message, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`
    ).run(referenceId, name, email, company, phone, service, engagement, budget, message);

    const settings = getSiteSettings();
    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: `Thank you! Your brief is saved and a ${settings.name} solutions architect will respond within 1 business day.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
