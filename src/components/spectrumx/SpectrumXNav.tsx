"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, BookOpen, Lightbulb, Brain } from "lucide-react";
import { cn } from "@/lib/utils";
import React from "react";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

const items: NavItem[] = [
  { href: "/spectrumx/whitepaper", label: "Complexity & Why Spectrum", icon: BookOpen },
  { href: "/spectrumx/fluency", label: "Fluency Framework", icon: Brain },
];

export function SpectrumXNav() {
  const pathname = usePathname();

  return (
  <header className="sticky top-[90px] z-40 border-b border-gray-800/50 bg-[#0D0D0D]/95 backdrop-blur-md">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 h-12 flex items-center gap-2">
        <nav className="flex items-center gap-1.5">
          {items.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== "/spectrumx" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs sm:text-sm transition-colors border",
                  active
                    ? "bg-white/5 text-cyan-300 border-cyan-400/20"
                    : "text-gray-300 hover:text-cyan-300 hover:bg-white/5 border-transparent"
                )}
                aria-current={active ? "page" : undefined}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
      {/* Top gradient rule */}
      <div className="absolute top-0 left-0 right-0 h-px bg-[linear-gradient(90deg,#ff8c00,#ffd300,#21d19f,#00a1ff,#7a5cff,#ff00c8)]" />
    </header>
  );
}

export default SpectrumXNav;
