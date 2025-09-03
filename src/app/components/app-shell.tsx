"use client";


import { PropsWithChildren, useState } from "react";
import { usePathname } from "next/navigation";
import { Header } from "./header";
import { TopNavigation } from "./top-navigation";
import { LeftNavigation } from "./left-navigation";
import { RightNavigation } from "./right-navigation";
import { Footer } from "./footer";

export function AppShell({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Sidebar collapsed state
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);

  const handleToggleLeft = () => setLeftCollapsed((c) => !c);
  const handleToggleRight = () => setRightCollapsed((c) => !c);

  return (
    <>
      <Header />
      <TopNavigation />
      {isHome ? (
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      ) : (
        <div className="flex flex-1 min-h-0">
          <LeftNavigation collapsed={leftCollapsed} onToggle={handleToggleLeft} />
          <main className="flex-1 p-6 overflow-auto">{children}</main>
          <RightNavigation collapsed={rightCollapsed} onToggle={handleToggleRight} />
        </div>
      )}
      <Footer />
    </>
  );
}
