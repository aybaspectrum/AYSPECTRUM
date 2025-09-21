"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MobileNav } from "./mobile-nav";
import { FloatingDock } from "./floating-dock";
import { Home, Rocket, PenTool, LogIn, Compass, ShoppingBag } from "lucide-react";
import { usePathname } from "next/navigation";

interface AppShellProps {
  children: React.ReactNode;
  className?: string;
}

export const AppShell: React.FC<AppShellProps> = ({ children, className }) => {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isSpectrumX = pathname?.startsWith("/spectrumx");
  const isSpectrumV = pathname?.startsWith("/spectrumv");

  return (
    <div className={cn("min-h-screen bg-neutral-900 text-white", className)}>
      {/* Top Navigation */}
  <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
  className="sticky top-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-md overflow-hidden"
      >
  <div className="container mx-auto flex h-[90px] items-center justify-between px-2.5 sm:px-3.5 lg:px-5">
          {/* Logo and Title */}
          <div className="flex items-center space-x-2.5 pl-1.5 md:pl-3">
            {/* Extra icon (logo2) */}
            <motion.div
              whileHover={{ scale: 1.2, transition: { type: "spring", stiffness: 200, damping: 24, delay: 0.02 } }}
              whileTap={{ scale: 0.95 }}
              aria-hidden
            >
              <Image
                src="/logo2.PNG"
                alt=""
                width={64}
                height={64}
                className="h-16 w-16 object-contain"
                priority
              />
            </motion.div>

            {/* Decorative orb (hidden on SpectrumX pages) */}
            {!isSpectrumX && (
              <motion.div
                whileHover={{ scale: 1.2, transition: { type: "spring", stiffness: 200, damping: 24, delay: 0.02 } }}
                whileTap={{ scale: 0.95 }}
                className="relative"
                aria-hidden
              >
                <div className="h-10 w-10 rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 p-[1px]">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-neutral-900">
                    <div className="h-5 w-5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
                  </div>
                </div>
                <div className="absolute inset-0 h-10 w-10 rounded-full bg-gradient-to-r from-cyan-400/20 via-purple-500/20 to-pink-500/20 blur-sm" />
              </motion.div>
            )}

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <h1 className="text-sm md:text-base font-bold text-white">
                {isSpectrumX ? "SpectrumX" : isSpectrumV ? "SpectrumV" : "ThinkOS"}
              </h1>
            </motion.div>
          </div>

          {/* Navigation Links */}
  <nav className="hidden md:flex items-center space-x-3.5 pr-1 md:pr-2">
            <motion.a
              href="/"
              whileHover={{ scale: 1.05 }}
  className="text-[11px] text-gray-300 hover:text-cyan-400 transition-colors duration-200"
            >
              Home
            </motion.a>
            <motion.a
              href="/instafolio"
              whileHover={{ scale: 1.05 }}
              className="text-[11px] text-gray-300 hover:text-cyan-400 transition-colors duration-200"
            >
              Instafolio
            </motion.a>
            <motion.a
              href="/onboarding"
              whileHover={{ scale: 1.05 }}
  className="text-[11px] text-gray-300 hover:text-cyan-400 transition-colors duration-200"
            >
              Onboarding
            </motion.a>
            <motion.a
              href="/spectrumx"
              whileHover={{ scale: 1.05 }}
              className="text-[11px] text-gray-300 hover:text-cyan-400 transition-colors duration-200"
            >
              SpectrumX
            </motion.a>
            <motion.a
              href="/spectrumv"
              whileHover={{ scale: 1.05 }}
              className="text-[11px] text-gray-300 hover:text-cyan-400 transition-colors duration-200"
            >
              SpectrumV
            </motion.a>
            
            {/* Join Now Button */}
            <motion.a
              href="/instafolio/upload"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="ml-4 px-4 py-2 bg-gradient-to-r from-cyan-400 to-purple-500 text-white text-[11px] font-semibold rounded-full hover:from-cyan-500 hover:to-purple-600 transition-all duration-200 shadow-lg"
            >
              Join Now
            </motion.a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileNavOpen(true)}
              className="p-1.5 text-gray-400 hover:text-cyan-400 transition-colors duration-200"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </motion.button>
          </div>
        </div>

  {/* Gradient bottom border (no red) */}
  <div className="absolute bottom-0 left-0 right-0 h-px bg-[linear-gradient(90deg,#ffd300,#21d19f,#00a1ff,#7a5cff)]" />
      </motion.header>

      {/* Mobile Navigation */}
      <MobileNav 
        isOpen={isMobileNavOpen} 
        onClose={() => setIsMobileNavOpen(false)} 
      />

  {/* Main Content */}
  <main className={cn("relative", isHome ? "pb-0 overflow-hidden" : "pb-12") }>
        {children}
      </main>

      {/* Floating Dock Navigation */}
    <FloatingDock
        className="bottom-20"
        items={[
  { title: "Home", href: "/", icon: <Home className="h-7 w-7" strokeWidth={2.5} /> },
  { title: "Instafolio", href: "/instafolio", icon: <Compass className="h-7 w-7" strokeWidth={2.5} /> },
      { title: "Onboarding", href: "/onboarding", icon: <Rocket className="h-7 w-7" strokeWidth={2.5} /> },
      { title: "Canvas", href: "/canvas", icon: <PenTool className="h-7 w-7" strokeWidth={2.5} /> },
  { title: "SpectrumX", href: "/spectrumx", icon: <Compass className="h-7 w-7" strokeWidth={2.5} /> },
  { title: "SpectrumV", href: "/spectrumv", icon: <ShoppingBag className="h-7 w-7" strokeWidth={2.5} /> },
      { title: "Sign in", href: "/auth/signin", icon: <LogIn className="h-7 w-7" strokeWidth={2.5} /> },
        ]}
      />

  {/* Sticky Footer */}
  <footer className="fixed inset-x-0 bottom-0 z-30 border-t border-gray-800/50 bg-[#0D0D0D] overflow-hidden h-9">
        {/* Full-spectrum top border line */}
  <div className="absolute top-0 left-0 right-0 h-px bg-[linear-gradient(90deg,#ff8c00,#ffd300,#21d19f,#00a1ff,#7a5cff,#ff00c8)]" />
    <div className="container mx-auto h-full px-3 sm:px-4 lg:px-6">
          <div className="flex h-full items-center justify-between">
            <div className="flex items-center gap-2 text-[11px] text-gray-200">
              <Image src="/logo1.png" alt="AY Spectrum logo" width={24} height={24} className="h-6 w-6 object-contain" />
              <span className="text-white font-semibold">AY Spectrum</span>
              {/* Mobile-only quick link */}
              <span className="sm:hidden h-1 w-1 rounded-full bg-gray-600 inline-block" />
              <a href="/portfolio" className="sm:hidden text-gray-400 hover:text-cyan-400 transition-colors">Ahmad Yousuf</a>
              <span className="sm:hidden h-1 w-1 rounded-full bg-gray-600 inline-block" />
              <a href="/qazi-wahid" className="sm:hidden text-gray-400 hover:text-cyan-400 transition-colors">Qazi Wahid</a>
              <span className="sm:hidden h-1 w-1 rounded-full bg-gray-600 inline-block" />
              <a href="/ay" className="sm:hidden text-gray-400 hover:text-cyan-400 transition-colors">AY</a>
              <span className="sm:hidden h-1 w-1 rounded-full bg-gray-600 inline-block" />
              {/* Removed Custom Portfolio & Admin mobile links */}
            </div>
            <div className="hidden items-center gap-3 text-[11px] text-gray-400 sm:flex">
              <a href="/portfolio" className="hover:text-cyan-400 transition-colors">Ahmad Yousuf</a>
              <span className="h-1 w-1 rounded-full bg-gray-600 inline-block" />
              <a href="/qazi-wahid" className="hover:text-cyan-400 transition-colors">Qazi Wahid</a>
              <span className="h-1 w-1 rounded-full bg-gray-600 inline-block" />
              <a href="/ay" className="hover:text-cyan-400 transition-colors">AY</a>
              <span className="h-1 w-1 rounded-full bg-gray-600 inline-block" />
              {/* Removed Custom Portfolio & Admin desktop links */}
              <span>© {new Date().getFullYear()}</span>
              <span className="h-1 w-1 rounded-full bg-gray-600 inline-block" />
              <span>All rights reserved</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

AppShell.displayName = "AppShell";
