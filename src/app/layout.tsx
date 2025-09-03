import type { Metadata } from "next"

import { Providers } from "./components/providers"
import { AppShell } from "./components/app-shell"

import "./globals.css"

export const metadata: Metadata = {
  title: "SpecStack",
  description: "Created using SpecStack",
  icons: [
    { rel: "icon", url: "/favicon.ico" },
    { rel: "icon", type: "image/svg+xml", url: "/logo.svg" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {


  return (
    <html lang="en">
      <head>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
  <link href="https://fonts.googleapis.com/css2?family=Doto:wght@100..900&family=Orbitron:wght@400..900&family=Prosto+One&display=swap" rel="stylesheet" />
      </head>
      <body
        className="antialiased text-white min-h-screen flex flex-col"
        style={{
          backgroundColor: '#0E0D0D',
          backgroundImage: 'url(/BGSpec.png)',
          backgroundSize: '20%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  )
}
