"use client";

export function Footer() {
  return (
    <footer className="w-full border-t-4 border-t-transparent bg-[#0E0D0D] text-center py-5 text-gray-300 text-base font-sans shadow-[0_-2px_24px_0_rgba(220,31,255,0.10)]" style={{ fontFamily: 'Inter, Segoe UI, Arial, sans-serif', borderImage: 'linear-gradient(to right, #00FFA3, #DC1FFF, #3137C9) 1' }}>
      <span className="font-bold tracking-wide">© {new Date().getFullYear()} SpecStack. All rights reserved.</span>
    </footer>
  );
}
