import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AYAI",
  description: "Reset state - minimal shell",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans bg-black text-white">
        {children}
      </body>
    </html>
  );
}
