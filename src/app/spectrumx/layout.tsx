import React from "react";
import { SpectrumXNav } from "@/components/spectrumx/SpectrumXNav";
import { Sidebar } from "@/components/ui/sidebar";
import { BookOpen, Brain } from "lucide-react";

export default function SpectrumXLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-900 text-white">
      <SpectrumXNav />
      <div className="flex">
        <Sidebar
            header={<span>Docs</span>}
            items={[
              { href: "/spectrumx/whitepaper", label: "AI Complexity", icon: <BookOpen className="h-4 w-4" /> },
              { href: "/spectrumx/fluency", label: "AI Fluency", icon: <Brain className="h-4 w-4" /> },
            ]}
          />
        <div className="min-w-0 flex-1">
          <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
