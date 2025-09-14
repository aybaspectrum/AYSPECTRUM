import React from "react";
import { SpectrumVNav } from "@/components/spectrumv/SpectrumVNav";
import { Sidebar } from "@/components/ui/sidebar";
import { HelpCircle, ShoppingBag, Newspaper, Phone, FileText } from "lucide-react";

export default function SpectrumVLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-900 text-white">
      <SpectrumVNav />
      <div className="flex">
        <Sidebar
          header={<span>SpectrumV</span>}
          items={[
            { href: "/spectrumv/products", label: "Products", icon: <ShoppingBag className="h-4 w-4" /> },
            { href: "/spectrumv/thrive", label: "Thrive", icon: <Newspaper className="h-4 w-4" /> },
            { href: "/spectrumv/request-proposal", label: "Request Proposal", icon: <FileText className="h-4 w-4" /> },
            { href: "/spectrumv/contact", label: "Contact", icon: <Phone className="h-4 w-4" /> },
            { href: "/spectrumv/faqs", label: "FAQs", icon: <HelpCircle className="h-4 w-4" /> },
          ]}
        />
        <div className="min-w-0 flex-1">
          <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
