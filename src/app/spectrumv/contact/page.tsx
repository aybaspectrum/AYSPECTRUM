import type { Metadata } from "next";
import BrandSectionHeader from "@/components/ui/brand-section-header";
import { ContactForm } from "@/components/spectrumv/ContactForm";

export const metadata: Metadata = {
  title: "Contact | SpectrumV",
  description: "Reach out to engage with SpectrumV.",
};

export default function SpectrumVContactPage() {
  return (
    <section className="space-y-6 container mx-auto px-4">
  <BrandSectionHeader eyebrow="SpectrumV" title="Contact / Engage" subtitle="Tell us about your needs and goals." brand="spectrumv" />
      <ContactForm />
    </section>
  );
}
