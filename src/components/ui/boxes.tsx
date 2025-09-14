"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BoxesCore = ({ className, ...rest }: { className?: string } & React.HTMLAttributes<HTMLDivElement>) => {
  const rows = React.useMemo(() => new Array(150).fill(1), []);
  const cols = React.useMemo(() => new Array(100).fill(1), []);
  // Full spectrum color utility
  // Boosted lightness for a brighter glow
  const colorWithAlpha = (hue: number, alpha: number, sat: number = 100, light: number = 72) =>
    `hsla(${hue % 360}, ${sat}%, ${light}%, ${alpha})`;

  return (
    <div
      style={{
        transform: `translate(-40%,-60%) skewX(-48deg) skewY(14deg) scale(0.675) rotate(0deg) translateZ(0)`,
      }}
      className={cn(
        "absolute -top-1/4 left-1/4 z-0 flex h-full w-full -translate-x-1/2 -translate-y-1/2 p-4",
        className,
      )}
      {...rest}
    >
      {rows.map((_, i) => (
        <motion.div
          key={`row` + i}
          className="relative h-8 w-16 border-l border-slate-700"
        >
          {cols.map((_, j) => {
            // Randomly decide if this cell should glow to avoid animating all cells
            const shouldGlow = Math.random() < 0.06; // ~6% of cells glow
            // Start hue and generate a rainbow sweep sequence
            const startHue = Math.floor(Math.random() * 360);
            const hueSeq = [0, 60, 120, 180, 240, 300, 360].map((d) => (startHue + d) % 360);
            const delay = Math.random() * 6; // 0-6s
            const duration = 2 + Math.random() * 4; // 2-6s
            const repeatDelay = 1 + Math.random() * 5; // 1-6s

            return (
              <motion.div
                key={`col` + j}
                className="relative h-8 w-16 border-t border-r border-slate-700"
                style={{ willChange: "box-shadow, background-color" }}
                animate={
                  shouldGlow
                    ? {
                        boxShadow: [
                          "0 0 0px rgba(0,0,0,0)",
                          ...hueSeq.map((h) => `0 0 28px 6px ${colorWithAlpha(h, 0.55)}`),
                          "0 0 0px rgba(0,0,0,0)",
                        ],
                        backgroundColor: [
                          "transparent",
                          ...hueSeq.map((h) => colorWithAlpha(h, 0.22)),
                          "transparent",
                        ],
                      }
                    : undefined
                }
                transition={
                  shouldGlow
                    ? {
                        duration: duration + hueSeq.length * 0.2,
                        delay,
                        repeat: Infinity,
                        repeatType: "loop",
                        repeatDelay,
                        ease: "linear",
                      }
                    : undefined
                }
              >
                {j % 2 === 0 && i % 2 === 0 ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="pointer-events-none absolute -top-[14px] -left-[22px] h-6 w-10 stroke-[1px] text-slate-700"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v12m6-6H6"
                    />
                  </svg>
                ) : null}
              </motion.div>
            );
          })}
        </motion.div>
      ))}
    </div>
  );
};

export const Boxes = React.memo(BoxesCore);

export default Boxes;
