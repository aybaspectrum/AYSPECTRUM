"use client";
import React from "react";
import { cn } from "@/lib/utils";

interface SparklesCoreProps {
  id?: string;
  className?: string;
  background?: string;
  minSize?: number;
  maxSize?: number;
  particleDensity?: number;
  particleColor?: string;
  particleSize?: number;
}

export const SparklesCore: React.FC<SparklesCoreProps> = ({
  id = "sparkles",
  className,
  background = "transparent",
  minSize = 0.4,
  maxSize = 1,
  particleDensity = 80, // Reduced for better performance
  particleColor = "hsl(var(--color-spectrum-cyan))",
  particleSize = 1.2,
}) => {
  return (
    <div className={cn("relative", className)}>
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ background }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {Array.from({ length: particleDensity }).map((_, i) => (
          <circle
            key={i}
            cx={`${Math.random() * 100}%`}
            cy={`${Math.random() * 100}%`}
            r={Math.random() * (maxSize - minSize) + minSize}
            fill={particleColor}
            opacity={Math.random() * 0.8 + 0.2}
            style={{
              animation: `sparkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
        
        {/* Add some moving particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <circle
            key={`moving-${i}`}
            cx={`${Math.random() * 100}%`}
            cy={`${Math.random() * 100}%`}
            r={0.5}
            fill="hsl(var(--color-spectrum-purple))"
            opacity={0.6}
            style={{
              animation: `move ${Math.random() * 10 + 5}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </svg>
      
      {/* Overlay gradient for depth */}
      <div 
        className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/20 pointer-events-none"
      />
    </div>
  );
};
