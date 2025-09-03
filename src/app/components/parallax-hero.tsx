"use client";

// Minimal implementation for Aceternity Hero Parallax
// https://ui.aceternity.com/components/hero-parallax
import { ReactNode } from "react";

interface ParallaxHeroProps {
  children?: ReactNode;
}

export default function ParallaxHero({ children }: ParallaxHeroProps) {
  return (
    <section className="relative w-full flex flex-col items-center justify-center min-h-[60vh] py-8 overflow-hidden bg-transparent">
      {/* You can add parallax layers or images here as needed */}
      <div className="z-10 w-full flex flex-col items-center justify-center">
        {children}
      </div>
      {/* Parallax background or effects would go here */}
    </section>
  );
}
