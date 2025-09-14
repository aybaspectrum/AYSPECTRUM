import Link from "next/link";
import type { Metadata } from "next";
import BrandSectionHeader from "@/components/ui/brand-section-header";
import { ParallaxLinks } from "@/components/ui/parallax-links";
import { ScenarioCard } from "@/components/ui/scenario-card";
import { HelpCircle, ShoppingBag, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "SpectrumV | Discover Possibilities",
  description:
    "Empowering Startups & Founders through synergies. Productized services, transparent value, and sustained partnerships.",
  openGraph: {
    title: "SpectrumV | Discover Possibilities",
    description:
      "Create shared value via transparent, sustained partnerships. Explore productized services and resources.",
    type: "website",
    images: [
      { url: "/spectrumv/opengraph-image", width: 1200, height: 630, alt: "SpectrumV | Discover Possibilities" },
    ],
  },
};

export default function SpectrumVOverviewPage() {
  const cards = [
    {
      href: "/spectrumv/products",
      title: "Productized Services",
      description: "From Idea Validation to Innovation Workshops—browse offerings.",
      image: "/logo1.png",
    },
    {
      href: "/spectrumv/faqs",
      title: "FAQs",
      description: "Answers to frequent questions and engagement models.",
      image: "/logo2.PNG",
    },
  ];
  const scenarios = [
    {
      title: "Founders & Startups",
      description: "Collaborate with clarity—aligned goals, transparent process, real outcomes.",
      icon: <Users className="h-5 w-5" />,
    },
    {
      title: "Productized Services",
      description: "Streamlined, scoped offerings to reduce back‑and‑forth and deliver value.",
      icon: <ShoppingBag className="h-5 w-5" />,
    },
    {
      title: "Questions?",
      description: "Explore FAQs or reach out to discuss what’s right for you.",
      icon: <HelpCircle className="h-5 w-5" />,
    },
  ];

  return (
    <section className="space-y-10">
      <div className="relative overflow-hidden rounded-2xl border border-gray-800/60 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950">
        <div className="relative z-10 container mx-auto px-4 py-10">
          <BrandSectionHeader
            eyebrow="SpectrumV"
            title="Startup Technology & Founders — Discover Possibilities"
            subtitle="Empowering Startups & Founders through synergies. Create shared value via transparent, sustained partnerships."
            brand="spectrumv"
          />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/spectrumv/products"
              className="px-4 py-2 rounded-md bg-spectrumv-gradient text-white shadow-spectrum-glow hover:shadow-spectrum-glow-strong transition-shadow"
            >
              See Products
            </Link>
            <Link
              href="/spectrumv/faqs"
              className="px-4 py-2 rounded-md border border-white/15 text-gray-200 hover:bg-white/5"
            >
              Read FAQs
            </Link>
            <a
              href="https://spectrumv.io"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-md border border-white/15 text-gray-200 hover:bg-white/5"
            >
              Visit spectrumv.io ↗
            </a>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full bg-spectrum-diagonal blur-2xl opacity-40" />
      </div>

      <div className="container mx-auto px-4">
        <BrandSectionHeader
          eyebrow="Explore"
          title="Get started"
          subtitle="Browse productized services and find answers to common questions."
          className="mb-2"
          brand="spectrumv"
        />
        <ParallaxLinks items={cards} />
      </div>

      <div className="container mx-auto px-4">
        <BrandSectionHeader
          eyebrow="Who we serve"
          title="Create value together"
          subtitle="Organized workflows, shared purpose, and lasting partnerships."
          className="mb-4"
          brand="spectrumv"
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((s) => (
            <ScenarioCard key={s.title} title={s.title} description={s.description} icon={s.icon}>
              <div className="mt-1 flex gap-2">
                <Link
                  href="/spectrumv/products"
                  className="px-3 py-1.5 rounded-md bg-spectrumv-gradient text-white text-sm shadow-spectrum-glow hover:shadow-spectrum-glow-strong transition-shadow"
                >
                  Browse products
                </Link>
                <Link
                  href="/spectrumv/faqs"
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
