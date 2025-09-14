import type { Metadata } from "next";
import BrandSectionHeader from "@/components/ui/brand-section-header";

export const metadata: Metadata = {
  title: "SpectrumX Vision",
  description: "Spectrum: the strategic orchestration layer for the Agentic Age—vision and pillars.",
  openGraph: {
    title: "SpectrumX Vision",
    description: "Navigating the Agentic Age with the Spectrum layer.",
    images: [
      { url: "/spectrumx/vision/opengraph-image", width: 1200, height: 630, alt: "SpectrumX Vision" },
    ],
  },
};
export default function SpectrumXVisionPage() {
  return (
    <section className="space-y-8 container mx-auto px-4">
      <BrandSectionHeader
        eyebrow="Vision"
        title="Spectrum: Navigating the Agentic Age"
  subtitle="A strategy‑first layer between business intent and multi‑agent execution — visualization, governance, and human‑in‑the‑loop control."
      />

  <div className="grid md:grid-cols-3 gap-6 max-w-4xl">
        <div className="rounded-lg border border-gray-800/60 p-5">
          <h3 className="font-semibold mb-2">Complexity Crisis</h3>
          <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
            <li>Context overload and observability gaps</li>
            <li>Coordination overhead and conflicts</li>
            <li>Emergent behavior and strategic drift</li>
          </ul>
        </div>
        <div className="rounded-lg border border-gray-800/60 p-5">
          <h3 className="font-semibold mb-2">The Spectrum Layer</h3>
          <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
            <li>Strategic Visualization Interface</li>
            <li>Agentic Workflow Designer</li>
            <li>Dynamic Scope & Observability</li>
          </ul>
        </div>
        <div className="rounded-lg border border-gray-800/60 p-5">
          <h3 className="font-semibold mb-2">SpectrumX ↔ SpectrumV</h3>
          <p className="text-gray-400 text-sm">
            Enterprise-grade orchestration meets open community to drive adoption and innovation.
          </p>
        </div>
      </div>
    </section>
  );
}
