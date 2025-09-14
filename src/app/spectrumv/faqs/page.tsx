import type { Metadata } from "next";
import BrandSectionHeader from "@/components/ui/brand-section-header";
import { Callout } from "@/components/ui/callout";

export const metadata: Metadata = {
  title: "FAQs | SpectrumV",
  description: "Frequently asked questions about SpectrumV offerings and engagement.",
  openGraph: {
    title: "FAQs | SpectrumV",
    description: "Answers to frequent questions and engagement models.",
    type: "article",
    images: [{ url: "/spectrumv/faqs/opengraph-image", width: 1200, height: 630, alt: "FAQs | SpectrumV" }],
  },
};

const faqs = [
  { q: "What is SpectrumV?", a: "SpectrumV focuses on empowering startups & founders through productized services and transparent, sustained partnerships." },
  { q: "Do you have predefined offerings?", a: "Yes. Explore Idea Validation, Innovation Workshops, Client Relations Workshop, and more." },
  { q: "Where can I find more details?", a: "Visit spectrumv.io for the latest offerings and updates." },
];

export default function SpectrumVFaqsPage() {
  return (
    <section className="space-y-6 container mx-auto px-4">
  <BrandSectionHeader eyebrow="SpectrumV" title="Frequently Asked Questions" subtitle="Fast answers to common questions." brand="spectrumv" />
      <Callout>
        For the full FAQ, see <a className="underline" href="https://spectrumv.io/frequent-questions-queries-faqs" target="_blank" rel="noreferrer">spectrumv.io/…/faqs</a>.
      </Callout>
      <div className="space-y-4 max-w-3xl">
        {faqs.map((f) => (
          <details key={f.q} className="rounded-md border border-gray-800/60 bg-neutral-950/60 p-4">
            <summary className="cursor-pointer font-medium text-white">{f.q}</summary>
            <div className="mt-2 text-gray-300 text-sm">{f.a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
