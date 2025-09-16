"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TypewriterProps {
  text: string | string[];
  speedMs?: number; // per character
  startDelayMs?: number;
  loop?: boolean;
  className?: string; // applies to text
  cursorClassName?: string; // extra classes on caret
  caretMode?: "bar" | "block";
  caretWidthPx?: number; // for bar caret
  gapPx?: number; // space between text and caret
  caretGradientClassName?: string; // optional gradient bg on caret
}

export function Typewriter({
  text,
  speedMs = 50,
  startDelayMs = 0,
  loop = false,
  className,
  cursorClassName,
  caretMode = "bar",
  caretWidthPx = 2,
  gapPx = 0,
  caretGradientClassName,
}: TypewriterProps) {
  const lines = useMemo(() => (Array.isArray(text) ? text : [text]), [text]);
  const [lineIdx, setLineIdx] = useState(0);
  const [display, setDisplay] = useState("");
  const [started, setStarted] = useState(false);
  const timerRef = useRef<number | null>(null);

  // Handle start delay
  useEffect(() => {
    if (started) return;
    const id = window.setTimeout(() => setStarted(true), startDelayMs);
    return () => window.clearTimeout(id);
  }, [started, startDelayMs]);

  // Type current line
  useEffect(() => {
    if (!started) return;
    const current = lines[lineIdx] ?? "";
    let i = 0;
    setDisplay("");
    function tick() {
      setDisplay(current.slice(0, i + 1));
      i += 1;
      if (i < current.length) {
        timerRef.current = window.setTimeout(tick, speedMs);
      } else {
        // Pause at end of line, then proceed or loop
        timerRef.current = window.setTimeout(() => {
          if (lineIdx < lines.length - 1) {
            setLineIdx((v) => v + 1);
          } else if (loop) {
            setLineIdx(0);
          }
        }, 900);
      }
    }
    timerRef.current = window.setTimeout(tick, speedMs);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [started, lineIdx, lines, speedMs, loop]);

  return (
    <span className={cn("inline-flex items-baseline")}> 
      <span aria-live="polite" className={className}>{display}</span>
      <span
        aria-hidden
        className={cn(
          "inline-block align-baseline animate-[blink_1s_step-end_infinite]",
          caretGradientClassName ? caretGradientClassName : "bg-current",
          cursorClassName
        )}
        style={{
          marginLeft: gapPx,
          width: caretMode === "bar" ? `${caretWidthPx}px` : undefined,
          height: "1.1em",
          // For block mode, match text height
          borderRadius: caretMode === "bar" ? 1 : 3,
          display: "inline-block",
          animation: "blink 1s step-end infinite",
        }}
      >
        {caretMode === "block" ? "\u00A0" : null}
      </span>
      <style jsx>{`
        @keyframes blink { 50% { opacity: 0; } }
      `}</style>
    </span>
  );
}

export default Typewriter;
