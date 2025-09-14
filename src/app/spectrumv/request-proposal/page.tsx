import type { Metadata } from "next";
import BrandSectionHeader from "@/components/ui/brand-section-header";
import RequestProposalForm from "../../../components/spectrumv/RequestProposalForm";

export const metadata: Metadata = {
  title: "Request Proposal | SpectrumV",
  description: "Request a tailored proposal for a SpectrumV productized service.",
};

export default function RequestProposalPage({ searchParams }: { searchParams?: { product?: string } }) {
  return (
    <section className="space-y-6 container mx-auto px-4">
  <BrandSectionHeader eyebrow="SpectrumV" title="Request Proposal" subtitle="Tell us what you need. We'll respond with a tailored proposal." brand="spectrumv" />
      <RequestProposalForm defaultProduct={searchParams?.product} />
    </section>
  );
}
