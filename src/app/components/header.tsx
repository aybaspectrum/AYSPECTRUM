"use client";

import Link from "next/link";
import Image from "next/image";

export function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-2 bg-[#0E0D0D] border-b-2 border-cyan-400">
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/Logo.png"
            alt="Logo"
            width={48}
            height={48}
            className="h-10 w-auto object-contain"
            priority
          />
          <span className="text-2xl font-bold tracking-wide text-white">StackAYAI</span>
        </Link>
      </div>
      <nav className="flex items-center gap-3">
        <Link
          href="/signin"
          className="px-3 py-1 rounded-md text-cyan-400 border border-cyan-400 font-semibold transition hover:bg-cyan-400 hover:text-black text-sm"
        >
          Sign In
        </Link>
        <Link
          href="/signup"
          className="px-3 py-1 rounded-md bg-gradient-to-l from-red-500 via-yellow-400 to-blue-500 text-white font-semibold transition hover:opacity-90 text-sm"
        >
          Sign Up
        </Link>
      </nav>
    </header>
  );
}
