import { ImageResponse } from "next/og";

export type OgOptions = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  gradient?: string; // CSS background string or partial to layer
  width?: number;
  height?: number;
};

export const OG_DEFAULT_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

const DEFAULT_BG =
  "radial-gradient(1200px 600px at 100% 0%, rgba(99,102,241,0.25), transparent 60%), radial-gradient(1200px 600px at 0% 100%, rgba(16,185,129,0.25), transparent 60%), linear-gradient(135deg, #0a0a0a, #111827 60%, #0a0a0a)";

export function pickOgTitle(raw: unknown, brand = "SpectrumX"): string {
  if (!raw) return brand;
  const title = String(raw);
  const parts = title.split("|").map((s) => s.trim());
  if (parts.length === 1) return parts[0] || brand;
  const nonBrand = parts.find((p) => !p.toLowerCase().includes(brand.toLowerCase()));
  return (nonBrand || parts[0] || brand).trim();
}

export function renderOgImage(opts: OgOptions) {
  const width = opts.width ?? OG_DEFAULT_SIZE.width;
  const height = opts.height ?? OG_DEFAULT_SIZE.height;
  const bg = opts.gradient ?? DEFAULT_BG;
  const eyebrow = opts.eyebrow ?? "SpectrumX";

  return new ImageResponse(
    (
      <div
        style={{
          width,
          height,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 64,
          background: bg,
          color: "white",
        }}
      >
        <div
          style={{
            fontSize: 24,
            color: "#a3a3a3",
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          {eyebrow}
        </div>
        <div style={{ height: 12 }} />
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.05,
            backgroundImage:
              "linear-gradient(90deg, #60a5fa, #a78bfa, #f472b6, #f59e0b, #34d399)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {opts.title}
        </div>
        {opts.subtitle ? (
          <>
            <div style={{ height: 16 }} />
            <div style={{ fontSize: 28, color: "#d4d4d4", maxWidth: 960 }}>{opts.subtitle}</div>
          </>
        ) : null}
      </div>
    ),
    { width, height }
  );
}
