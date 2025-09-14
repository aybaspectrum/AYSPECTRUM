import type { Metadata } from "next";
import BrandSectionHeader from "@/components/ui/brand-section-header";
import RequestProposalForm from "../../../components/spectrumv/RequestProposalForm";

export const metadata: Metadata = {
  title: "Request Proposal | SpectrumV",
  description: "Request a tailored proposal for a SpectrumV productized service.",
};

type PageProps = {
  searchParams?: Promise<{ product?: string } | Record<string, unknown>>;
};

export default async function RequestProposalPage({ searchParams }: PageProps) {
  const sp = (await searchParams) as { product?: string } | undefined;
  return (
    <section className="space-y-6 container mx-auto px-4">
      <BrandSectionHeader
        eyebrow="SpectrumV"
        title="Request Proposal"
        subtitle="Tell us what you need. We'll respond with a tailored proposal."
        brand="spectrumv"
      />
      <RequestProposalForm defaultProduct={sp?.product} />
    </section>
  );
}
