import type { Metadata } from "next";
import BrandSectionHeader from "@/components/ui/brand-section-header";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { spectrumVProducts } from "@/data/spectrumv/products";

export const metadata: Metadata = {
  title: "Products | SpectrumV",
  description: "Explore productized services: idea validation, innovation workshops, and more.",
  openGraph: {
    title: "Products | SpectrumV",
    description: "Productized services for founders & startups.",
    type: "article",
    images: [{ url: "/spectrumv/products/opengraph-image", width: 1200, height: 630, alt: "Products | SpectrumV" }],
  },
};

const products = spectrumVProducts;

export default function SpectrumVProductsPage() {
  return (
    <section className="space-y-6 container mx-auto px-4">
      <BrandSectionHeader
        eyebrow="SpectrumV"
        title="Productized Services"
        subtitle="Streamlined, scoped offerings to reduce back‑and‑forth and deliver value."
        brand="spectrumv"
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <Card key={p.slug} className="border-gray-800/60 bg-neutral-950/60 p-4">
            {p.tag ? <div className="text-[11px] text-cyan-300">{p.tag}</div> : null}
            <h3 className="mt-1 font-semibold">{p.title}</h3>
            {p.price ? <div className="text-gray-400 text-sm">{p.price}</div> : null}
            <p className="mt-1 text-sm text-gray-400">{p.summary}</p>
            <div className="mt-3">
              <Link href={`/spectrumv/products/${p.slug}`} className="text-sm text-cyan-300 hover:underline">
                Learn more →
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
