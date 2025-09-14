import { OG_CONTENT_TYPE, OG_DEFAULT_SIZE, renderOgImage } from "@/lib/og";
import { spectrumVProducts } from "@/data/spectrumv/products";

export const runtime = "edge";
export const alt = "Product | SpectrumV";
export const size = { ...OG_DEFAULT_SIZE };
export const contentType = OG_CONTENT_TYPE;

type Params = { params: { slug: string } };

export default async function Image({ params }: Params) {
  const p = spectrumVProducts.find((x) => x.slug === params.slug);
  const title = p?.title ?? "Product";
  const subtitle = p?.summary ?? "SpectrumV productized service";
  return renderOgImage({ eyebrow: "SpectrumV", title, subtitle, width: size.width, height: size.height });
}
