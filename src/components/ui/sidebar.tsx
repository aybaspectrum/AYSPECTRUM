"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import React from "react";
import { Pin, PinOff, Eye, EyeOff } from "lucide-react";

export type SidebarItem = {
  href: string;
  label: string;
  icon?: React.ReactNode;
};

export function Sidebar({
  items,
  className,
  header,
  offsetTop = 90 + 48,
  collapsedWidth = 45,
  expandedWidth = 176,
  hoverDelay = 60,
  footerHeight = 36,
  pinnable = false,
  initialPinned = false,
  showHeaderWhenCollapsed = true,
  storageKey,
  controlSmall = false,
  initialClickToOpenOnly = false,
  itemTextClassName,
}: {
  items: SidebarItem[];
  className?: string;
  header?: React.ReactNode;
  offsetTop?: number;
  collapsedWidth?: number;
  expandedWidth?: number;
  hoverDelay?: number;
  footerHeight?: number;
  pinnable?: boolean;
  initialPinned?: boolean;
  showHeaderWhenCollapsed?: boolean;
  storageKey?: string;
  /** Reduce control buttons and icons to ~50% size for compact UIs */
  controlSmall?: boolean;
  /** When true, ignore hover; open only on click (can be toggled via header button) */
  initialClickToOpenOnly?: boolean;
  /** Optional className for the item label text (to shrink by ~30% etc.) */
  itemTextClassName?: string;
}) {
  const pathname = usePathname();
  const [hovered, setHovered] = React.useState(false);
  const [pinned, setPinned] = React.useState(initialPinned);
  const [clickOnly, setClickOnly] = React.useState(initialClickToOpenOnly);
  const hoverTimer = React.useRef<number | null>(null);

  // Load persisted pin state on mount (client only)
  React.useEffect(() => {
    if (!storageKey) return;
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === "1" || saved === "0") setPinned(saved === "1");
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  // Persist when changed
  React.useEffect(() => {
    if (!storageKey) return;
    try {
      window.localStorage.setItem(storageKey, pinned ? "1" : "0");
    } catch {}
  }, [pinned, storageKey]);
  // Reserve only collapsed width for layout; expand overlay panel on top
  const reservedWidth = pinned ? expandedWidth : collapsedWidth;
  const panelWidth = pinned || hovered ? expandedWidth : collapsedWidth;
  const btnSize = controlSmall ? "h-3 w-3" : "h-6 w-6";
  const iconSize = controlSmall ? "h-2 w-2" : "h-4 w-4";
  return (
    <aside
      className={cn(
        "hidden md:block shrink-0 relative bg-transparent",
        className
      )}
      style={{
        position: "sticky",
        top: offsetTop,
        width: reservedWidth,
        height: `calc(100vh - ${offsetTop}px - ${footerHeight}px)`,
      }}
      onMouseEnter={() => {
        if (pinned || clickOnly) return;
        if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
        hoverTimer.current = window.setTimeout(() => setHovered(true), hoverDelay);
      }}
      onMouseLeave={() => {
        if (pinned) return;
        if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
        hoverTimer.current = null;
        setHovered(false);
      }}
      onClick={(e) => {
        // If clickOnly, a click on the collapsed rail should open; stop propagation so content behind doesn't capture
        if (clickOnly && !pinned && !hovered) {
          e.stopPropagation();
          setHovered(true);
        }
      }}
    >
      {/* Overlay panel expands over content to the right */}
      <div
        className={cn(
          "absolute inset-y-0 left-0 z-50 bg-[#0D0D0D]/95 transition-[width] duration-200 ease-out"
        )}
        style={{ width: panelWidth }}
      >
        {header ? (
          <div className={cn(
            "flex items-center justify-between px-2 py-2",
            !showHeaderWhenCollapsed && !hovered ? "opacity-0" : ""
          )}>
            <div className="flex items-center gap-2">
              {header}
            </div>
            <div className="flex items-center gap-1">
              {/* Click-to-open toggle */}
              <button
                type="button"
                aria-label={clickOnly ? "Disable click-only (allow hover)" : "Enable click-only (disable hover)"}
                onClick={() => setClickOnly((v) => !v)}
                className={cn(
                  "inline-flex items-center justify-center rounded text-gray-300 hover:bg-neutral-800",
                  btnSize,
                  clickOnly ? "text-cyan-300" : "text-gray-300"
                )}
                title={clickOnly ? "Click-only enabled" : "Click-only disabled"}
              >
                {clickOnly ? <EyeOff className={iconSize} /> : <Eye className={iconSize} />}
              </button>
              {pinnable ? (
                <button
                  type="button"
                  aria-label={pinned ? "Unpin sidebar" : "Pin sidebar"}
                  onClick={() => setPinned((v) => !v)}
                  className={cn(
                    "inline-flex items-center justify-center rounded text-gray-300 hover:bg-neutral-800",
                    btnSize,
                    pinned ? "text-cyan-300" : "text-gray-300"
                  )}
                  title={pinned ? "Pinned" : "Unpinned"}
                >
                  {pinned ? <Pin className={iconSize} /> : <PinOff className={iconSize} />}
                </button>
              ) : null}
            </div>
          </div>
        ) : null}
        <nav className="p-0">
          <ul className="space-y-1.5">
            {items.map((it) => {
              const active = pathname === it.href || (it.href !== "/spectrumx" && pathname.startsWith(it.href));
              const iconNode = React.isValidElement(it.icon)
                ? React.cloneElement(it.icon as any, {
                    className: cn(
                      controlSmall ? "h-3 w-3" : "h-4 w-4",
                      (it.icon as any)?.props?.className
                    ),
                  })
                : it.icon;
              return (
                <li key={it.href}>
                  <Link
                    href={it.href}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 transition-colors",
                      active
                        ? "bg-white/5 text-cyan-300 ring-1 ring-cyan-400/20"
                        : "text-gray-300 hover:text-cyan-300 hover:bg-white/5"
                    )}
                  >
                    {iconNode ? (
                      <span
                        className={cn(
                          "flex-shrink-0 flex items-center justify-center",
                          controlSmall ? "h-4 w-4" : "h-5 w-5"
                        )}
                      >
                        {iconNode}
                      </span>
                    ) : null}
                    <span
                      className={cn(
                        "truncate transition-opacity leading-none text-center self-center",
                        pinned || hovered ? "opacity-100" : "opacity-0",
                        itemTextClassName || (controlSmall ? "text-[10px]" : "text-[12px]")
                      )}
                    >
                      {it.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        {/* Gradient right border */}
        <div className="pointer-events-none absolute top-0 right-0 h-full w-px bg-[linear-gradient(180deg,#ffd300,#21d19f,#00a1ff,#7a5cff)]" />
      </div>
    </aside>
  );
}

export default Sidebar;
