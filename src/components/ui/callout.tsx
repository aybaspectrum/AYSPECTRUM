"use client";
import React from "react";
import { cn } from "@/lib/utils";

type Variant = "info" | "warning" | "success";

const styles: Record<Variant, string> = {
  info: "border-sky-400/30 bg-sky-400/5 text-sky-200",
  warning: "border-amber-400/30 bg-amber-400/5 text-amber-200",
  success: "border-emerald-400/30 bg-emerald-400/5 text-emerald-200",
};

export function Callout({
  children,
  variant = "info",
  className,
}: {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <div className={cn("rounded-lg border p-4 text-sm", styles[variant], className)}>
      {children}
    </div>
  );
}

export default Callout;
