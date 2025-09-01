"use client";

export function Footer() {
  return (
    <footer className="w-full border-t border-gray-800 bg-zinc-950 text-center py-4 text-gray-400 text-sm">
      © {new Date().getFullYear()} AYAI. All rights reserved.
    </footer>
  );
}
