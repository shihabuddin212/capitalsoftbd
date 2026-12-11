import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { getInquiries } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  return NextResponse.json({ items: getInquiries() });
}
