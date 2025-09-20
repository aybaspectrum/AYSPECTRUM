import { NextResponse } from "next/server";
import { z } from "zod";
import type { PortfolioData } from "@/types/portfolio";
import { getPortfolioData, savePortfolioData } from "@/lib/portfolio-db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getPortfolioData();
    return NextResponse.json(data, {
      status: 200,
      headers: { 
        "Content-Type": "application/json", 
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        "Pragma": "no-cache",
        "Expires": "0"
      },
    });
  } catch (err: any) {
    console.error("Portfolio GET error:", err);
    return NextResponse.json({ error: "Failed to read" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const auth = req.headers.get("authorization") || "";
    const token = auth.startsWith("Bearer ") ? auth.slice("Bearer ".length) : "";

    const serverHasToken = Boolean(process.env.ADMIN_TOKEN && String(process.env.ADMIN_TOKEN).length > 0);
    const isProd = process.env.NODE_ENV === "production";

    // In production, require a matching token. In dev, if no ADMIN_TOKEN is set, allow saves for convenience.
    if ((isProd && (!serverHasToken || token !== process.env.ADMIN_TOKEN)) || (!isProd && serverHasToken && token !== process.env.ADMIN_TOKEN)) {
      return NextResponse.json({ error: "Unauthorized", serverHasToken }, { status: 401 });
    }

    const body = (await req.json()) as unknown;
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    // Minimal schema safety: only check top-level structure to avoid blocking valid data
    const DataSchema: z.ZodType<PortfolioData> = z.object({
      site: z
        .object({
          brand: z.string().optional(),
          tagline: z.string().optional(),
          title: z.string().optional(),
          description: z.string().optional(),
          footerYear: z.number().optional(),
        })
        .optional(),
      hero: z.object({
        eyebrow: z.string(),
        phrases: z.array(z.string()),
        avatar: z.string().optional(),
        subline: z.string().optional(),
        typeScalePct: z.number().optional(),
        sublineScalePct: z.number().optional(),
        ctas: z.array(z.object({ label: z.string(), href: z.string(), primary: z.boolean().optional() })).optional(),
      }),
      about: z.object({ title: z.string().optional(), paragraphs: z.array(z.string()).optional() }).optional(),
      stats: z.array(z.object({ label: z.string(), percent: z.union([z.number(), z.string()]) })).optional(),
      education: z
        .array(z.object({ period: z.string(), title: z.string(), institution: z.string(), location: z.string().optional(), skills: z.array(z.string()) }))
        .optional(),
      skills: z.array(z.object({ number: z.string(), title: z.string(), text: z.string() })).optional(),
      social: z.object({ linkedin: z.string().optional(), github: z.string().optional() }).optional(),
      embed: z
        .object({
          enabled: z.boolean().optional(),
          url: z.string().optional(),
          helperText: z.string().optional(),
          helperLinkLabel: z.string().optional(),
          helperHref: z.string().optional(),
          profileName: z.string().optional(),
          profileTitle: z.string().optional(),
          profileAvatar: z.string().optional(),
        })
        .optional(),
      projects: z.array(
        z.object({ id: z.string(), title: z.string(), period: z.string(), summary: z.string(), tags: z.array(z.string()), image: z.string().optional(), link: z.string().optional() })
      ),
      experiences: z.array(
        z.object({ company: z.string(), role: z.string(), period: z.string(), location: z.string().optional(), bullets: z.array(z.string()) })
      ),
      contact: z.object({ email: z.string().optional(), description: z.string().optional(), calendly: z.string().optional() }),
    });
    const parsed = DataSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload", details: parsed.error.issues }, { status: 400 });
    }
    
    await savePortfolioData(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error("Portfolio PUT error:", e);
    return NextResponse.json({ error: "Failed to save", details: e.message }, { status: 500 });
  }
}
