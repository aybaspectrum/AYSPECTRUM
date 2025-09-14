import { OG_CONTENT_TYPE, OG_DEFAULT_SIZE, pickOgTitle, renderOgImage } from "@/lib/og";
import { metadata } from "./page";

export const runtime = "edge";
export const alt = "AI Fluency | SpectrumX";
export const size = { ...OG_DEFAULT_SIZE };
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const title = pickOgTitle(metadata.title as unknown, "SpectrumX");
  const description = metadata.openGraph?.description ?? metadata.description ?? undefined;
  return renderOgImage({
    eyebrow: "SpectrumX",
    title,
    subtitle: description,
    width: size.width,
    height: size.height,
  });
}
