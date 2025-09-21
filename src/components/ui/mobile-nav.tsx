"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />
          
          {/* Mobile Menu */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 z-50 h-full w-80 bg-black/95 backdrop-blur-md border-l border-gray-800"
          >
            <div className="flex h-12 items-center justify-between px-4 border-b border-gray-800">
              <h2 className="text-base font-semibold text-cyan-400">Menu</h2>
              <button
                onClick={onClose}
                className="p-1.5 text-gray-400 hover:text-cyan-400 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <nav className="flex flex-col space-y-1 px-3 py-4">
              <a
                href="/"
                onClick={onClose}
                className="px-3 py-2 text-sm text-gray-300 hover:text-cyan-400 hover:bg-cyan-400/10 rounded-md transition-all duration-200"
              >
                Home
              </a>
              <a
                href="/instafolio"
                onClick={onClose}
                className="px-3 py-2 text-sm text-gray-300 hover:text-cyan-400 hover:bg-cyan-400/10 rounded-md transition-all duration-200"
              >
                Instafolio
              </a>
              <a
                href="/onboarding"
                onClick={onClose}
                className="px-3 py-2 text-sm text-gray-300 hover:text-cyan-400 hover:bg-cyan-400/10 rounded-md transition-all duration-200"
              >
                Onboarding
              </a>
              <a
                href="/spectrumx"
                onClick={onClose}
                className="px-3 py-2 text-sm text-gray-300 hover:text-cyan-400 hover:bg-cyan-400/10 rounded-md transition-all duration-200"
              >
                SpectrumX
              </a>
              <a
                href="/spectrumv"
                onClick={onClose}
                className="px-3 py-2 text-sm text-gray-300 hover:text-cyan-400 hover:bg-cyan-400/10 rounded-md transition-all duration-200"
              >
                SpectrumV
              </a>
              <div className="px-3 py-2.5 mt-4">
                <a
                  href="/instafolio/upload"
                  onClick={onClose}
                  className="block w-full px-3 py-2 text-sm text-center bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-semibold rounded-md hover:from-cyan-500 hover:to-purple-600 transition-all duration-200"
                >
                  Join Now
                </a>
              </div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
