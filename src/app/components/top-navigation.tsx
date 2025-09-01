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
    <nav className="w-full flex justify-center border-b border-gray-800 bg-black/95 backdrop-blur px-6">
      <ul className="flex gap-6 py-3">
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
                    ? "bg-gradient-to-r from-red-500 via-yellow-400 via-green-400 via-blue-500 to-violet-500 bg-clip-text text-transparent shadow-lg scale-105"
                    : "bg-zinc-900 text-zinc-200 hover:bg-gradient-to-r hover:from-red-500 hover:via-yellow-400 hover:via-green-400 hover:via-blue-500 hover:to-violet-500 hover:bg-clip-text hover:text-transparent hover:scale-105")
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
