import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppShell } from "@/components/ui/app-shell";
import { AuthProvider } from "@/components/providers/AuthProvider";
import "./globals.css";

// Next.js font loaders must be called at module scope
const inter = Inter({ subsets: ["latin"], display: "swap" });

// Compute site URL for metadataBase
const vercelUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || vercelUrl || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SpectrumX - Curiosity to Clarity with Sense-making",
    template: "%s | SpectrumX - Curiosity to Clarity with Sense-making",
  },
  description: "Clarity-first platform for cognitive mapping and insight synthesis",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} min-h-screen font-sans`}
        suppressHydrationWarning
        data-app-root
      >
        <AuthProvider>
          <AppShell>
            {children}
          </AppShell>
        </AuthProvider>
      </body>
    </html>
  );
}
