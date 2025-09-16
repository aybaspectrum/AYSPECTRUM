"use client";
import React from "react";

export function IconButton({
  title,
  onClick,
  icon,
  className = "",
  variant = "ghost",
}: {
  title: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  icon: React.ReactNode;
  className?: string;
  variant?: "ghost" | "primary" | "danger";
}) {
  const base = "inline-flex h-7 w-7 items-center justify-center rounded-md text-gray-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40";
  const style =
    variant === "danger"
      ? " hover:bg-red-500/10 text-red-300 hover:text-red-200"
      : variant === "primary"
      ? " bg-white/10 hover:bg-white/20"
      : " hover:bg-white/10";
  return (
    <button type="button" aria-label={title} title={title} onClick={onClick} className={base + style + (className ? " " + className : "")}>
      <span className="pointer-events-none [&>svg]:h-3 [&>svg]:w-3">{icon}</span>
    </button>
  );
}
