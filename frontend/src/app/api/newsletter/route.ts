import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body?.email ?? "").trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Valid email required." }, { status: 400 });
    }

    const backendUrl = process.env.BACKEND_API_URL?.replace(/\/+$/, "");
    if (backendUrl) {
      try {
        const upstream = await fetch(`${backendUrl}/api/newsletter`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
          signal: AbortSignal.timeout(2000),
        });
        if (upstream.ok) {
          return NextResponse.json(await upstream.json(), { status: 200 });
        }
      } catch {
        // Fallback to shared SQLite DB
      }
    }

    const db = getDb();
    db.prepare("INSERT OR IGNORE INTO newsletter_subscribers (email) VALUES (?)").run(email);

    return NextResponse.json({ ok: true, email }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
