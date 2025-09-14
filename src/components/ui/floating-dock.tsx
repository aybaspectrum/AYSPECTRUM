"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type DockItem = {
  title: string;
  href: string;
  icon: React.ReactNode;
};

interface FloatingDockProps {
  items: DockItem[];
  className?: string;
}

/**
 * FloatingDock - a simple, glassy dock-style navigation bar.
 * - Fixed bottom-center by default (use className to change positioning)
 * - Scales icons on hover and shows a label tooltip
 */
export function FloatingDock({ items, className }: FloatingDockProps) {
  return (
    <nav
      aria-label="Primary"
      className={cn(
        "pointer-events-auto fixed inset-x-0 bottom-6 z-40 mx-auto w-full max-w-md",
        className
      )}
    >
      <div className="mx-4">
        {/* Scale down the dock by 50% */}
        <div className="origin-bottom scale-50">
          <div className="relative flex items-center justify-between rounded-2xl border border-white/15 px-3 py-2 backdrop-blur-xl shadow-lg
            bg-[linear-gradient(90deg,#ff8c00,#ffd300,#21d19f,#00a1ff,#7a5cff,#ff00c8)]">
          {items.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              className="group relative flex h-12 w-12 items-center justify-center rounded-xl text-black transition-colors hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50"
              aria-label={item.title}
              title={item.title}
            >
              <motion.div
                initial={false}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex items-center justify-center"
              >
                {item.icon}
              </motion.div>
              {/* Tooltip */}
              <div className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full opacity-0 transition-opacity group-hover:opacity-100">
                <div className="whitespace-nowrap rounded-md bg-black/80 px-2 py-1 text-xs text-white shadow-lg ring-1 ring-white/10">
                  {item.title}
                </div>
              </div>
            </a>
          ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
