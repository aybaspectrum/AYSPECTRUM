import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const set = Boolean(process.env.ADMIN_TOKEN && String(process.env.ADMIN_TOKEN).length > 0);
  return NextResponse.json({ set });
}
