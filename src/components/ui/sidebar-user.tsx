"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Home, Rocket, PenTool, User, Compass, ShoppingBag } from "lucide-react";
import React from "react";
import { Avatar } from "@/components/ui/avatar";

export function SidebarUser({
  offsetTop = 90,
  collapsedWidth = 45,
  expandedWidth = 176,
  hoverDelay = 60,
  footerHeight = 36,
}: {
  offsetTop?: number;
  collapsedWidth?: number;
  expandedWidth?: number;
  hoverDelay?: number;
  footerHeight?: number;
}) {
  const pathname = usePathname();
  const items = [
    { href: "/", label: "Home", icon: <Home className="h-4 w-4" /> },
    { href: "/onboarding", label: "Onboarding", icon: <Rocket className="h-4 w-4" /> },
    { href: "/canvas", label: "Canvas", icon: <PenTool className="h-4 w-4" /> },
  { href: "/spectrumx", label: "SpectrumX", icon: <Compass className="h-4 w-4" /> },
  { href: "/spectrumv", label: "SpectrumV", icon: <ShoppingBag className="h-4 w-4" /> },
    { href: "/auth/signin", label: "Account", icon: <User className="h-4 w-4" /> },
  ];

  const [hovered, setHovered] = React.useState(false);
  const hoverTimer = React.useRef<number | null>(null);
  const reservedWidth = collapsedWidth;
  const panelWidth = hovered ? expandedWidth : collapsedWidth;
  return (
    <aside
      className={cn("hidden md:block shrink-0 relative z-40 bg-transparent")}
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
      {/* Overlay panel expands over content */}
      <div
        className={cn(
          "absolute inset-y-0 left-0 z-40 bg-[#0D0D0D]/95 transition-[width] duration-200 ease-out"
        )}
        style={{ width: panelWidth }}
      >
        <div className="px-3 py-3">
          <div className="flex items-center gap-2">
            <Avatar size={28} />
            <span className={cn("text-xs text-gray-400 transition-opacity", hovered ? "opacity-100" : "opacity-0")}>Profile</span>
          </div>
        </div>
        <nav className="p-0">
          <ul className="space-y-1.5">
            {items.map(({ href, label, icon }) => {
              const active = pathname === href || (href !== "/" && pathname.startsWith(href));
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                      active
                        ? "bg-white/5 text-cyan-300 ring-1 ring-cyan-400/20"
                        : "text-gray-300 hover:text-cyan-300 hover:bg-white/5"
                    )}
                  >
                    <span className="h-4 w-4 flex-shrink-0">{icon}</span>
                    <span className={cn("truncate transition-opacity", hovered ? "opacity-100" : "opacity-0")}>{label}</span>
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

export default SidebarUser;
