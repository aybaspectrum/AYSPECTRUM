"use client";

import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Button } from "@heroui/react";

export function Header() {
  return (
    <Navbar
      position="static"
  className="border-b border-gray-800 bg-[#0E0D0D] backdrop-blur shadow-md px-6 py-3 flex items-center"
    >
      <div className="flex items-center justify-between w-full">
        <a href="/" className="flex items-center gap-6 group">
          <img src="/Logo.png" alt="StackAYAI Logo" className="h-12 w-auto max-w-[3.5rem] object-contain group-hover:scale-105 transition-transform duration-200" />
          <span
            className="font-extrabold text-3xl bg-gradient-to-r from-blue-500 via-green-400 to-violet-500 bg-clip-text text-transparent drop-shadow-lg tracking-wide pr-4 orbitron-title group-hover:underline"
            style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: 700 }}
          >
            StackAYAI
          </span>
        </a>
        <div className="flex gap-2 pr-2 ml-auto">
          <Button
            className="px-3 py-1 rounded-full font-semibold text-xs bg-cyan-400 text-black border-none outline-none shadow-none hover:brightness-110 transition-all duration-200 font-sans"
            style={{ fontFamily: '-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif' }}
          >
            Sign In
          </Button>
          <Button
            className="px-3 py-1 rounded-full font-semibold text-xs bg-gradient-to-l from-red-500 via-orange-400 via-yellow-400 via-green-400 via-blue-500 via-indigo-500 to-violet-500 text-white border-none outline-none shadow-none hover:brightness-110 transition-all duration-200 font-sans"
            style={{ fontFamily: '-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif' }}
          >
            Sign Up
          </Button>
        </div>
      </div>
    </Navbar>
  );
}
