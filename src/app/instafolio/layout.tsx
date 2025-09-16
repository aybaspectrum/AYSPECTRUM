import React from "react";
import { Sidebar } from "@/components/ui/sidebar";
import Link from "next/link";
import { Home, Play, Pencil, Layers, Monitor } from "lucide-react";

export const metadata = {
  title: "InstaFolio | AY Spectrum",
  description: "Unified portfolio: native, embed, and admin editor",
};

export default function InstaFolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-900 text-white">
      <header className="sticky top-0 z-40 border-b border-neutral-900 bg-black/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-1.5">
          <Link href="/instafolio" className="text-[11px] uppercase tracking-wider text-gray-300">Instafolio</Link>
          <nav className="flex items-center gap-3 text-[11px] text-gray-400">
            <Link href="/instafolio" className="hover:text-white">Instafolio</Link>
            <Link href="/qazi-wahid" className="hover:text-white">Demo</Link>
            <Link href="/instafolio/edit" className="hover:text-white">Create/Edit</Link>
            <Link href="/instafolio/version-n1" className="hover:text-white">VersionN1</Link>
            <Link href="/instafolio/version-kaz" className="hover:text-white">VersionKAZ</Link>
          </nav>
        </div>
      </header>
      <div className="flex relative">
        <Sidebar
          pinnable
          initialPinned={false}
          showHeaderWhenCollapsed={false}
          storageKey="instafolio.sidebar.pinned"
          controlSmall
          initialClickToOpenOnly
          offsetTop={72}
          header={undefined}
          itemTextClassName="text-[10px]"
          items={[
            { href: "/instafolio", label: "Instafolio", icon: <Home /> },
            { href: "/qazi-wahid", label: "Demo", icon: <Play /> },
            { href: "/instafolio/edit", label: "Create/Edit", icon: <Pencil /> },
            { href: "/instafolio/version-n1", label: "VersionN1", icon: <Layers /> },
            { href: "/instafolio/version-kaz", label: "VersionKAZ", icon: <Monitor /> },
          ]}
        />
        <div className="min-w-0 flex-1">
          <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
