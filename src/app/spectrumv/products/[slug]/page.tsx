import type { Metadata } from "next";
import BrandSectionHeader from "@/components/ui/brand-section-header";
import { spectrumVProducts } from "@/data/spectrumv/products";
import Link from "next/link";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return spectrumVProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = spectrumVProducts.find((pdt) => pdt.slug === slug);
  const title = product ? `${product.title} | SpectrumV` : "Product | SpectrumV";
  const description = product?.summary ?? "Productized service";
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      images: [{ url: `/spectrumv/products/${slug}/opengraph-image`, width: 1200, height: 630, alt: title }],
    },
  } satisfies Metadata;
}

export default async function SpectrumVProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = spectrumVProducts.find((pr) => pr.slug === slug);
  if (!product) {
    return (
      <section className="container mx-auto px-4 py-8">
  <BrandSectionHeader eyebrow="SpectrumV" title="Product not found" subtitle="Check the link and try again." brand="spectrumv" />
        <Link href="/spectrumv/products" className="text-cyan-300 hover:underline">Back to products</Link>
      </section>
    );
  }
  return (
    <section className="space-y-6 container mx-auto px-4">
  <BrandSectionHeader eyebrow="SpectrumV" title={product.title} subtitle={product.summary} brand="spectrumv" />
      {product.price ? <div className="text-gray-300">Pricing: {product.price}</div> : null}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-md border border-gray-800/60 bg-neutral-950/60 p-4">
          <h3 className="font-semibold mb-2">What’s included</h3>
          <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
            {(product.includes ?? ["Scoped deliverables", "Clear outcomes"]).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-md border border-gray-800/60 bg-neutral-950/60 p-4">
          <h3 className="font-semibold mb-2">Outcomes</h3>
          <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
            {(product.outcomes ?? ["Speed", "Clarity", "Confidence"]).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-md border border-gray-800/60 bg-neutral-950/60 p-4">
          <h3 className="font-semibold mb-2">Process</h3>
          <ol className="list-decimal list-inside text-sm text-gray-300 space-y-1">
            {(product.process ?? ["Intake", "Work", "Review"]).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
        </div>
      </div>
      <div className="pt-2 flex gap-3">
  <Link href={`/spectrumv/request-proposal?product=${encodeURIComponent(product.slug)}`} className="px-4 py-2 rounded-md bg-spectrumv-gradient text-white shadow-spectrum-glow hover:shadow-spectrum-glow-strong transition-shadow">Request Proposal</Link>
        <Link href="/spectrumv/contact" className="px-4 py-2 rounded-md border border-white/15 text-gray-200">Contact / Engage</Link>
      </div>
    </section>
  );
}
