import { NextRequest, NextResponse } from "next/server";
import { drizzle } from "drizzle-orm/vercel-postgres";
import { sql } from "@vercel/postgres";
import { users } from "@/server/db/schema";
import { eq } from "drizzle-orm";
import crypto from "crypto";

// In production, store tokens in a table and send real emails
export async function POST(req: NextRequest) {
  const { email } = (await req.json()) as { email?: string };
  if (!email) return NextResponse.json({ error: "Email required" }, { status: 400 });

  const db = drizzle(sql);
  const [user] = await db.select().from(users).where(eq(users.email, email));
  if (!user) return NextResponse.json({ ok: true }); // Don't reveal if user exists

  // Generate a reset token (in production, store in DB and set expiry)
  const token = crypto.randomBytes(32).toString("hex");
  // TODO: Store token in DB and send email with reset link
  // e.g. https://yoursite.com/auth/reset?token=...

  // For now, just return the token for demo
  return NextResponse.json({ ok: true, token });
}
