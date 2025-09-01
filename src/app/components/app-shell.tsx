"use client";

import { PropsWithChildren } from "react";
import { usePathname } from "next/navigation";
import { Header } from "./header";
import { TopNavigation } from "./top-navigation";
import { LeftNavigation } from "./left-navigation";
import { RightNavigation } from "./right-navigation";
import { Footer } from "./footer";

export function AppShell({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      <Header />
      <TopNavigation />
      {isHome ? (
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      ) : (
        <div className="flex flex-1 min-h-0">
          <LeftNavigation />
          <main className="flex-1 p-6 overflow-auto">{children}</main>
          <RightNavigation />
        </div>
      )}
      <Footer />
    </>
  );
}
