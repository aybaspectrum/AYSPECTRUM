import React from "react";
import { InternalSectionLayout } from "@/components/ui/internal-section-layout";
import { HelpCircle, ShoppingBag, Newspaper, Phone, FileText } from "lucide-react";

export default function SpectrumVLayout({ children }: { children: React.ReactNode }) {
  return (
    <InternalSectionLayout
      title="SpectrumV"
      basePath="/spectrumv"
      navLinks={[
        { href: "/spectrumv/products", label: "Products" },
        { href: "/spectrumv/thrive", label: "Thrive" },
        { href: "/spectrumv/request-proposal", label: "Proposal" },
        { href: "/spectrumv/contact", label: "Contact" },
        { href: "/spectrumv/faqs", label: "FAQs" },
      ]}
      sidebarHeader={<span>SpectrumV</span>}
      sidebarItems={[
        { href: "/spectrumv/products", label: "Products", icon: <ShoppingBag /> },
        { href: "/spectrumv/thrive", label: "Thrive", icon: <Newspaper /> },
        { href: "/spectrumv/request-proposal", label: "Request Proposal", icon: <FileText /> },
        { href: "/spectrumv/contact", label: "Contact", icon: <Phone /> },
        { href: "/spectrumv/faqs", label: "FAQs", icon: <HelpCircle /> },
      ]}
    >
      {children}
    </InternalSectionLayout>
  );
}
