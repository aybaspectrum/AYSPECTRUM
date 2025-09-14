import { OG_CONTENT_TYPE, OG_DEFAULT_SIZE, pickOgTitle, renderOgImage } from "@/lib/og";
import { metadata } from "./page";

export const runtime = "edge";
export const alt = "FAQs | SpectrumV";
export const size = { ...OG_DEFAULT_SIZE };
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const title = pickOgTitle(metadata.title as unknown, "SpectrumV");
  const description = metadata.description ?? "Answers to frequent questions and engagement models.";
  return renderOgImage({
    eyebrow: "SpectrumV",
    title,
    subtitle: description,
    width: size.width,
    height: size.height,
  });
}
