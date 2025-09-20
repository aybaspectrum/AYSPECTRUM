import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const hasToken = Boolean(process.env.ADMIN_TOKEN && String(process.env.ADMIN_TOKEN).length > 0);
  const nodeEnv = process.env.NODE_ENV;
  const deployment = process.env.VERCEL ? "Vercel" : "Local";
  
  return NextResponse.json({
    hasAdminToken: hasToken,
    tokenLength: hasToken ? process.env.ADMIN_TOKEN?.length : 0,
    environment: nodeEnv,
    deployment,
    timestamp: new Date().toISOString()
  });
}