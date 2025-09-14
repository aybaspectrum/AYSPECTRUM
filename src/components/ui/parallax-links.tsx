"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import React, { useRef } from "react";
import { cn } from "@/lib/utils";

export type ParallaxLink = {
  href: string;
  title: string;
  description?: string;
  image: string; // can be /public path or remote url (configure next.config)
};

export function ParallaxLinks({ items, className }: { items: ParallaxLink[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div style={{ y }} className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group overflow-hidden rounded-xl border border-gray-800/60 bg-neutral-950/60 hover:bg-white/5 transition-colors"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <h3 className="text-sm font-semibold text-white">{item.title}</h3>
              {item.description ? (
                <p className="mt-1 text-xs text-gray-400">{item.description}</p>
              ) : null}
            </div>
          </Link>
        ))}
      </motion.div>
    </div>
  );
}

export default ParallaxLinks;
