import type { Metadata } from "next";
import BrandSectionHeader from "@/components/ui/brand-section-header";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { spectrumVArticles } from "@/data/spectrumv/articles";

export const metadata: Metadata = {
  title: "Thrive | SpectrumV",
  description: "Articles and updates for founders & startups.",
  openGraph: {
    title: "Thrive | SpectrumV",
    description: "Articles and updates for founders & startups.",
    type: "website",
    images: [{ url: "/spectrumv/opengraph-image", width: 1200, height: 630, alt: "Thrive | SpectrumV" }],
  },
};

export default function SpectrumVThrivePage() {
  return (
    <section className="space-y-6 container mx-auto px-4">
  <BrandSectionHeader eyebrow="SpectrumV" title="Thrive" subtitle="Insights, guides, and updates." brand="spectrumv" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {spectrumVArticles.map((a) => (
          <Card key={a.slug} className="border-gray-800/60 bg-neutral-950/60 p-4">
            <h3 className="font-semibold">{a.title}</h3>
            <div className="text-xs text-gray-400">{a.readTime}</div>
            <div className="mt-3">
              <Link
                href={`https://spectrumv.io/${a.slug}`}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-cyan-300 hover:underline"
              >
                Read on spectrumv.io ↗
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
