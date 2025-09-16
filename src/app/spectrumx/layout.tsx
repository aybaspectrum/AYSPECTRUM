import React from "react";
import { InternalSectionLayout } from "@/components/ui/internal-section-layout";
import { BookOpen, Brain } from "lucide-react";

export default function SpectrumXLayout({ children }: { children: React.ReactNode }) {
  return (
    <InternalSectionLayout
      title="SpectrumX"
      basePath="/spectrumx"
      navLinks={[
        { href: "/spectrumx/whitepaper", label: "Whitepaper" },
        { href: "/spectrumx/fluency", label: "Fluency" },
      ]}
      sidebarHeader={<span>Docs</span>}
      sidebarItems={[
        { href: "/spectrumx/whitepaper", label: "AI Complexity", icon: <BookOpen /> },
        { href: "/spectrumx/fluency", label: "AI Fluency", icon: <Brain /> },
      ]}
    >
      {children}
    </InternalSectionLayout>
  );
}
