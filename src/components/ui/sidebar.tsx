"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import React from "react";

export type SidebarItem = {
  href: string;
  label: string;
  icon?: React.ReactNode;
};

export function Sidebar({
  items,
  className,
  header,
  offsetTop = 90 + 48,
  collapsedWidth = 45,
  expandedWidth = 176,
  hoverDelay = 60,
  footerHeight = 36,
}: {
  items: SidebarItem[];
  className?: string;
  header?: React.ReactNode;
  offsetTop?: number;
  collapsedWidth?: number;
  expandedWidth?: number;
  hoverDelay?: number;
  footerHeight?: number;
}) {
  const pathname = usePathname();
  const [hovered, setHovered] = React.useState(false);
  const hoverTimer = React.useRef<number | null>(null);
  // Reserve only collapsed width for layout; expand overlay panel on top
  const reservedWidth = collapsedWidth;
  const panelWidth = hovered ? expandedWidth : collapsedWidth;
  return (
    <aside
      className={cn(
        "hidden md:block shrink-0 relative bg-transparent",
        className
      )}
      style={{
        position: "sticky",
        top: offsetTop,
        width: reservedWidth,
        height: `calc(100vh - ${offsetTop}px - ${footerHeight}px)`,
      }}
      onMouseEnter={() => {
        if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
        hoverTimer.current = window.setTimeout(() => setHovered(true), hoverDelay);
      }}
      onMouseLeave={() => {
        if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
        hoverTimer.current = null;
        setHovered(false);
      }}
    >
      {/* Overlay panel expands over content to the right */}
      <div
        className={cn(
          "absolute inset-y-0 left-0 z-40 bg-[#0D0D0D]/95 transition-[width] duration-200 ease-out"
        )}
        style={{ width: panelWidth }}
      >
        {header ? (
          <div className={cn("px-3 py-3 text-xs text-gray-400", hovered ? "opacity-100" : "opacity-0")}>{header}</div>
        ) : null}
        <nav className="p-0">
          <ul className="space-y-1.5">
            {items.map((it) => {
              const active = pathname === it.href || (it.href !== "/spectrumx" && pathname.startsWith(it.href));
              return (
                <li key={it.href}>
                  <Link
                    href={it.href}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                      active
                        ? "bg-white/5 text-cyan-300 ring-1 ring-cyan-400/20"
                        : "text-gray-300 hover:text-cyan-300 hover:bg-white/5"
                    )}
                  >
                    {it.icon ? <span className="h-4 w-4 flex-shrink-0">{it.icon}</span> : null}
                    <span className={cn("truncate transition-opacity", hovered ? "opacity-100" : "opacity-0")}>{it.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        {/* Gradient right border */}
        <div className="pointer-events-none absolute top-0 right-0 h-full w-px bg-[linear-gradient(180deg,#ffd300,#21d19f,#00a1ff,#7a5cff)]" />
      </div>
    </aside>
  );
}

export default Sidebar;
