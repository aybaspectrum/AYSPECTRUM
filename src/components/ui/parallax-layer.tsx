"use client";
import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ParallaxLayerProps {
  factor?: number; // movement factor relative to scroll (e.g., 0.1)
  className?: string;
  children?: React.ReactNode;
}

export function ParallaxLayer({ factor = 0.12, className, children }: ParallaxLayerProps) {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY * factor);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [factor]);

  return (
    <div
      className={cn("pointer-events-none will-change-transform", className)}
      style={{ transform: `translateY(${y}px)` }}
      aria-hidden
    >
      {children}
    </div>
  );
}

export default ParallaxLayer;
