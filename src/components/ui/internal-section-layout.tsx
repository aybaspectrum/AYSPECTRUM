"use client";
import React from "react";
import Link from "next/link";
import { Sidebar, SidebarItem } from "./sidebar";
import { Wrench } from "lucide-react";
import { usePathname } from "next/navigation";

export interface InternalSectionLayoutProps {
  title: string;
  basePath: string; // e.g. /instafolio or /spectrumx
  navLinks: { href: string; label: string }[];
  sidebarItems: SidebarItem[];
  sidebarHeader?: React.ReactNode;
  offsetTop?: number; // default combined height if nested under main header
  showSettingsButton?: boolean;
  headerControls?: React.ReactNode; // Custom controls to render in header
  children: React.ReactNode;
}

export function InternalSectionLayout({ title, basePath, navLinks, sidebarItems, sidebarHeader, offsetTop = 122, showSettingsButton = true, headerControls, children }: InternalSectionLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-neutral-900 text-white">
      {/* Subheader under the main global header */}
      <header className="fixed inset-x-0 top-[90px] z-40 border-b border-neutral-900 bg-black/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-0.5">
          <div className="flex items-center gap-2">
            <Link href={basePath} className="text-[11px] uppercase tracking-wider text-gray-300">{title}</Link>
            {/* Render custom header controls or fallback to sidebar settings */}
            {headerControls || (showSettingsButton && (
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('sidebar:openSettings'))}
                className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-neutral-800/60 text-gray-200 hover:bg-neutral-700/70"
                title="Sidebar Settings"
                aria-label="Sidebar Settings"
              >
                <Wrench className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
          <nav className="flex items-center gap-2 text-[11px] text-gray-400">
            {navLinks.map(l => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={active ? "text-white font-semibold" : "hover:text-white"}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <div className="flex relative mt-8">{/* push below subheader */}
        <Sidebar
          pinnable
          initialPinned={false}
          showHeaderWhenCollapsed={false}
          storageKey={`${title.toLowerCase()}.sidebar.pinned`}
          controlSmall
          initialClickToOpenOnly
          offsetTop={offsetTop}
          footerHeight={36}
          enableResize
          enableHide
          minExpandedWidth={130}
          maxExpandedWidth={300}
          dynamicHeightSelector=".internal-section-content"
          header={sidebarHeader}
          itemTextClassName="text-[10px]"
          items={sidebarItems}
        />
        <div className="min-w-0 flex-1">
          <div className="internal-section-content container mx-auto px-3 sm:px-4 lg:px-6 pt-2 pb-2">{children}</div>
        </div>
      </div>
    </div>
  );
}
