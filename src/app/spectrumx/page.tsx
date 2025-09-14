import Link from "next/link";
import { ParallaxLinks } from "@/components/ui/parallax-links";
import BrandSectionHeader from "@/components/ui/brand-section-header";
import type { Metadata } from "next";
import { ScenarioCard } from "@/components/ui/scenario-card";
import { LibraryBig, Rocket, LifeBuoy, Database, PenTool, PackageSearch } from "lucide-react";

export const metadata: Metadata = {
  title: "SpectrumX | Strategic Orchestration",
  description:
    "SpectrumX is a human‑centric orchestration layer that connects business intent to multi‑agent execution with clarity, control, and governance.",
  openGraph: {
    title: "SpectrumX | Strategic Orchestration",
    description:
      "Connect intent to multi‑agent execution with visualization, governance, and human‑in‑the‑loop control.",
    type: "website",
    images: [
      {
        url: "/spectrumx/opengraph-image",
        width: 1200,
        height: 630,
        alt: "SpectrumX | Strategic Orchestration",
      },
    ],
  },
};

export default function SpectrumXOverviewPage() {
  const cards = [
    {
      href: "/spectrumx/whitepaper",
      title: "AI Complexity",
      description: "Whitepaper on the complexity crisis and the Spectrum layer.",
      image: "/logo2.PNG",
    },
    {
      href: "/spectrumx/fluency",
      title: "AI Fluency",
      description: "4D competencies for effective human–AI collaboration.",
      image: "/logo1.png",
    },
  ];
  const scenarios = [
    {
      title: "Research Intelligence",
      description: "Multi‑agent research that aggregates sources, drafts briefs, and cites claims.",
      icon: <LibraryBig className="h-5 w-5" />,
    },
    {
      title: "Sales Pipeline Copilot",
      description: "Qualify leads, draft outreach, and sync CRM with human‑in‑the‑loop.",
      icon: <Rocket className="h-5 w-5" />,
    },
    {
      title: "Support Triage Swarm",
      description: "Auto‑classify tickets, propose resolutions, and escalate with context.",
      icon: <LifeBuoy className="h-5 w-5" />,
    },
    {
      title: "Data Quality Watchdog",
      description: "Continuously check data freshness, drift, and anomalies; alert owners.",
      icon: <Database className="h-5 w-5" />,
    },
    {
      title: "Content Ops Studio",
      description: "Plan, generate, and review content across channels with approvals.",
      icon: <PenTool className="h-5 w-5" />,
    },
    {
      title: "Supply Chain Optimizer",
      description: "Forecast demand, rebalance inventory, and recommend shipments.",
      icon: <PackageSearch className="h-5 w-5" />,
    },
  ];

  return (
    <section className="space-y-10">
      <div className="relative overflow-hidden rounded-2xl border border-gray-800/60 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950">
        <div className="relative z-10 container mx-auto px-4 py-10">
          <BrandSectionHeader
            eyebrow="SpectrumX"
            title="Strategic Orchestration for the Agentic Age"
            subtitle="A human‑centric layer that connects business intent to multi‑agent execution with clarity, control, and governance."
          />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/onboarding"
              className="px-4 py-2 rounded-md bg-spectrum-gradient text-white shadow-spectrum-glow hover:shadow-spectrum-glow-strong transition-shadow"
            >
              Start Mapping
            </Link>
            <Link
              href="/spectrumx/whitepaper"
              className="px-4 py-2 rounded-md border border-white/15 text-gray-200 hover:bg-white/5"
            >
              Read the Whitepaper
            </Link>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full bg-spectrum-diagonal blur-2xl opacity-40" />
      </div>

      <div className="container mx-auto px-4">
        <BrandSectionHeader
          eyebrow="Explore"
          title="Docs & Concepts"
          subtitle="Get up to speed on the complexity crisis, the Spectrum layer, and competencies for human–AI collaboration."
          className="mb-2"
        />
        <ParallaxLinks items={cards} />
      </div>

      <div className="container mx-auto px-4">
        <BrandSectionHeader
          eyebrow="Use cases"
          title="What you can build"
          subtitle="Start from practical, governed patterns—then customize for your stack."
          className="mb-4"
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((s) => (
            <ScenarioCard key={s.title} title={s.title} description={s.description} icon={s.icon}>
              <div className="mt-1 flex gap-2">
                <Link
                  href="/onboarding"
                  className="px-3 py-1.5 rounded-md bg-spectrum-gradient text-white text-sm shadow-spectrum-glow hover:shadow-spectrum-glow-strong transition-shadow"
                >
                  Start from template
                </Link>
                <Link
                  href="/spectrumx/whitepaper"
                  className="px-3 py-1.5 rounded-md border border-white/15 text-gray-200 text-sm hover:bg-white/5"
                >
                  Learn more
                </Link>
              </div>
            </ScenarioCard>
          ))}
        </div>
      </div>
    </section>
  );
}
