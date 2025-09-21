import React from "react";
import { InternalSectionLayout } from "@/components/ui/internal-section-layout";
import { HeaderControls } from "./_components/HeaderControls";
import { CollapsedSectionsProvider } from "@/components/providers/CollapsedSectionsProvider";
import { Home, Play, Pencil, Layers, Monitor, Upload } from "lucide-react";

export const metadata = {
  title: "InstaFolio | AY Spectrum",
  description: "Unified portfolio: native, embed, and admin editor",
};

export default function InstaFolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <CollapsedSectionsProvider>
      <InternalSectionLayout
        title="Instafolio"
        basePath="/instafolio"
        navLinks={[
          { href: "/instafolio", label: "Instafolio" },
          { href: "/instafolio/upload", label: "🚀 CV Upload" },
          { href: "/qazi-wahid", label: "Demo" },
          { href: "/instafolio/edit", label: "Create/Edit" },
          { href: "/instafolio/version-n1", label: "VersionN1" },
          { href: "/instafolio/version-kaz", label: "VersionKAZ" },
        ]}
        sidebarItems={[
          { href: "/instafolio", label: "Instafolio", icon: <Home /> },
          { href: "/instafolio/upload", label: "🚀 CV Upload", icon: <Upload /> },
          { href: "/qazi-wahid", label: "Demo", icon: <Play /> },
          { href: "/instafolio/edit", label: "Create/Edit", icon: <Pencil /> },
          { href: "/instafolio/version-n1", label: "VersionN1", icon: <Layers /> },
          { href: "/instafolio/version-kaz", label: "VersionKAZ", icon: <Monitor /> },
        ]}
        sidebarHeader={undefined}
        headerControls={<HeaderControls />}
      >
        {children}
      </InternalSectionLayout>
    </CollapsedSectionsProvider>
  );
}
