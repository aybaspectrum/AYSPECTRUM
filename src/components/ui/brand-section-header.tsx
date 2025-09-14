"use client";
import React from "react";
import { cn } from "@/lib/utils";

export function BrandSectionHeader({
  eyebrow,
  title,
  subtitle,
  className,
  brand = "default",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
  brand?: "default" | "spectrumv";
}) {
  const titleClass = brand === "spectrumv" ? "bg-spectrumv-gradient" : "bg-spectrum-gradient";
  return (
    <header className={cn("space-y-2", className)}>
      {eyebrow ? (
        <div className="text-[11px] uppercase tracking-wider text-sky-300/80">{eyebrow}</div>
      ) : null}
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
        <span className={cn(titleClass, "bg-clip-text text-transparent")}>{title}</span>
      </h2>
      {subtitle ? (
        <p className="text-gray-300 max-w-prose leading-relaxed">{subtitle}</p>
      ) : null}
    </header>
  );
}

export default BrandSectionHeader;
