import type { Metadata } from "next"

import { AppShell } from "./components/app-shell"

import "./globals.css"

export const metadata: Metadata = {
  title: "JStack App",
  description: "Created using JStack",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {


  return (
    <html lang="en">
      <body className="antialiased bg-zinc-950 text-white min-h-screen flex flex-col">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
