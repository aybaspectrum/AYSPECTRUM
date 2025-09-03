"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/canvas", label: "Canvas" },
  { href: "/compass", label: "Compass" },
  { href: "/map", label: "Map" },
  { href: "/guild", label: "Guild" },
];

export function TopNavigation() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
  <nav className="w-full flex justify-center border-b border-cyan-400 bg-black px-6 h-12 min-h-0">
      <ul className="flex gap-6 py-1 font-semibold text-base text-white items-center" style={{ fontFamily: 'Prosto One, Orbitron, sans-serif', fontWeight: 600 }}>
        {navLinks.map((link) => {
          // Only apply active style after mount to avoid hydration mismatch
          const isActive = mounted && pathname.startsWith(link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                className={
                  "relative px-6 py-2 rounded-xl font-semibold transition-all duration-200 text-base flex items-center justify-center " +
                  (isActive
                    ? "text-white underline underline-offset-8 decoration-2"
                    : "text-white hover:underline hover:underline-offset-8 hover:decoration-2")
                }
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
