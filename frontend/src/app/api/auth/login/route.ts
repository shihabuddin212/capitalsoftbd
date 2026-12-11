import { NextResponse } from "next/server";
import { getDb, verifyPassword } from "@/lib/db";
import {
  createSessionToken,
  isHttpsRequest,
  SESSION_COOKIE_NAME,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") || "";
  const isFormSubmit =
    contentType.includes("application/x-www-form-urlencoded") ||
    contentType.includes("multipart/form-data");

  try {
    let username = "";
    let password = "";

    if (isFormSubmit) {
      const formData = await req.formData();
      username = String(formData.get("username") ?? "").trim();
      password = String(formData.get("password") ?? "");
    } else {
      const body = await req.json();
      username = String(body?.username ?? "").trim();
      password = String(body?.password ?? "");
    }

    if (!username || !password) {
      if (isFormSubmit) {
        return NextResponse.redirect(
          new URL("/admin/login?error=Username+and+password+are+required.", req.url),
          303
        );
      }
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const db = getDb();
    const user = db
      .prepare("SELECT id, username, password_hash, role FROM admin_users WHERE username = ?")
      .get(username) as
      | { id: number; username: string; password_hash: string; role: string }
      | undefined;

    if (!user || !verifyPassword(password, user.password_hash)) {
      if (isFormSubmit) {
        return NextResponse.redirect(
          new URL("/admin/login?error=Invalid+User+ID+or+Password.", req.url),
          303
        );
      }
      return NextResponse.json(
        { error: "Invalid credentials. Please check your User ID and Password." },
        { status: 401 }
      );
    }

    const token = createSessionToken({
      userId: user.id,
      username: user.username,
      role: user.role,
    });

    const response = isFormSubmit
      ? NextResponse.redirect(new URL("/admin", req.url), 303)
      : NextResponse.json({
          ok: true,
          user: { id: user.id, username: user.username, role: user.role },
        });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttpsRequest(req),
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    if (isFormSubmit) {
      return NextResponse.redirect(
        new URL("/admin/login?error=Login+failed.", req.url),
        303
      );
    }
    return NextResponse.json({ error: "Login failed." }, { status: 400 });
  }
}
