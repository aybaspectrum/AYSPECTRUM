"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import React from "react";
import { createPortal } from "react-dom";
import { Pin, PinOff, Eye, EyeOff, ChevronsLeft, ChevronsRight, Wrench, X, LayoutPanelLeft, ScanEye, ArrowLeftRight } from "lucide-react";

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
  sizeScale = 1,
  enableResize = false,
  minExpandedWidth = 140,
  maxExpandedWidth = 320,
  enableHide = false,
  dynamicHeightSelector,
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
  /** Multiplier to scale internal control + icon sizes (e.g. 1.25 for +25%). */
  sizeScale?: number;
  /** Allow user drag-resizing expanded width */
  enableResize?: boolean;
  /** Bounds for drag-resize (applies to expanded width) */
  minExpandedWidth?: number;
  maxExpandedWidth?: number;
  /** Allow user hide/unhide */
  enableHide?: boolean;
  /** Optional CSS selector for a content wrapper whose height (minus its top padding spacer) should determine sidebar height when shorter than viewport region */
  dynamicHeightSelector?: string;
}) {
  const pathname = usePathname();
  const [hovered, setHovered] = React.useState(false);
  const [pinned, setPinned] = React.useState(initialPinned);
  const [clickOnly, setClickOnly] = React.useState(initialClickToOpenOnly);
  const [internalScale, setInternalScale] = React.useState(sizeScale);
  const [hidden, setHidden] = React.useState(false);
  const [userExpandedWidth, setUserExpandedWidth] = React.useState(expandedWidth);
  const [settingsOpen, setSettingsOpen] = React.useState(false);
  const settingsBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const [settingsPos, setSettingsPos] = React.useState<{ top: number; left: number; width: number }>({ top: 0, left: 0, width: 200 });
  const dragState = React.useRef<{startX:number;startWidth:number}|null>(null);
  const hoverTimer = React.useRef<number | null>(null);
  const [dynamicHeight, setDynamicHeight] = React.useState<number | null>(null);

  // Load persisted pin state on mount (client only)
  React.useEffect(() => {
    if (!storageKey) return;
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === "1" || saved === "0") setPinned(saved === "1");
      if (enableResize) {
        const w = window.localStorage.getItem(storageKey + ".width");
        if (w) {
          const n = Number(w);
          if (Number.isFinite(n) && n >= minExpandedWidth && n <= maxExpandedWidth) setUserExpandedWidth(n);
        }
      }
      if (enableHide) {
        const h = window.localStorage.getItem(storageKey + ".hidden");
        if (h === "1") setHidden(true);
      }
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
  React.useEffect(() => {
    if (!storageKey || !enableResize) return;
    try { window.localStorage.setItem(storageKey + ".width", String(userExpandedWidth)); } catch {}
  }, [userExpandedWidth, enableResize, storageKey]);
  React.useEffect(() => {
    if (!storageKey || !enableHide) return;
    try { window.localStorage.setItem(storageKey + ".hidden", hidden ? "1" : "0"); } catch {}
  }, [hidden, enableHide, storageKey]);
  // Reserve only collapsed width for layout; expand overlay panel on top
  const effectiveScale = internalScale; // now adjustable via settings popover
  const _scale = effectiveScale > 0 ? effectiveScale : 1;
  const collapsedAdj = Math.round(collapsedWidth * _scale);
  const expandedAdjBase = enableResize ? userExpandedWidth : expandedWidth;
  const expandedAdj = Math.round(expandedAdjBase * _scale);
  const reservedWidth = hidden ? 0 : (pinned ? expandedAdj : collapsedAdj);
  const panelWidth = hidden ? 0 : (pinned || hovered ? expandedAdj : collapsedAdj);
  // Dynamic sizing knob: derive pixel sizes then apply scale multiplier.
  const baseBtn = controlSmall ? 12 : 24; // px
  // Increase icon size baseline by additional 20% (previously 1.25x -> now 1.5x overall)
  const baseIcon = (controlSmall ? 8 : 16) * 1.5; // +50% icon size vs original
  const btnPx = Math.round(baseBtn * _scale);
  const iconPx = Math.round(baseIcon * _scale);
  const buttonStyle: React.CSSProperties = { width: btnPx, height: btnPx, minWidth: btnPx, minHeight: btnPx };
  const iconStyle: React.CSSProperties = { width: iconPx, height: iconPx, minWidth: iconPx, minHeight: iconPx };
  // Event listeners for settings modal dispatched actions
  React.useEffect(() => {
    const togglePin = () => setPinned(p => !p);
    const toggleAutohide = () => setClickOnly(c => !c);
    const hideSidebar = () => enableHide && setHidden(true);
    const scaleHandler = (e: Event) => {
      const ce = e as CustomEvent<{value:number}>;
      if (typeof ce.detail?.value === 'number') setInternalScale(ce.detail.value);
    };
    const openSettings = () => { setSettingsOpen(true); setHovered(true); };
    window.addEventListener('sidebar:togglePin', togglePin as any);
    window.addEventListener('sidebar:toggleAutohide', toggleAutohide as any);
    window.addEventListener('sidebar:hide', hideSidebar as any);
    window.addEventListener('sidebar:scale', scaleHandler as any);
    window.addEventListener('sidebar:openSettings', openSettings as any);
    return () => {
      window.removeEventListener('sidebar:togglePin', togglePin as any);
      window.removeEventListener('sidebar:toggleAutohide', toggleAutohide as any);
      window.removeEventListener('sidebar:hide', hideSidebar as any);
      window.removeEventListener('sidebar:scale', scaleHandler as any);
      window.removeEventListener('sidebar:openSettings', openSettings as any);
    };
  }, [enableHide]);
  if (hidden) {
    return enableHide ? (
      <div
        className={cn("hidden md:block shrink-0 relative", className)}
  style={{ position: "sticky", top: offsetTop, width: 18, height: dynamicHeight != null ? dynamicHeight : `calc(100vh - ${offsetTop}px - ${footerHeight}px)` }}
      >
        <button
          type="button"
          onClick={() => setHidden(false)}
          className="absolute left-0 top-2 flex h-6 w-6 items-center justify-center rounded-md bg-neutral-800 text-gray-300 hover:text-cyan-300"
          title="Show sidebar"
          aria-label="Show sidebar"
        >
          <ChevronsRight className="h-4 w-4" />
        </button>
      </div>
    ) : null;
  }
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
  height: dynamicHeight != null ? dynamicHeight : `calc(100vh - ${offsetTop}px - ${footerHeight}px)`,
      }}
      onMouseEnter={() => {
        if (pinned || clickOnly) return;
        if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
        hoverTimer.current = window.setTimeout(() => setHovered(true), hoverDelay);
      }}
      onMouseLeave={() => {
        if (pinned || settingsOpen) return; // keep open while settings modal visible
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
      {dynamicHeightSelector && (
        <DynamicHeightWatcher selector={dynamicHeightSelector} offsetTop={offsetTop} footerHeight={footerHeight} onHeight={setDynamicHeight} />
      )}
      {/* Overlay panel expands over content to the right */}
      <div
        className={cn(
          "absolute inset-y-0 left-0 z-50 bg-[#0D0D0D]/95 transition-[width] duration-200 ease-out"
        )}
        style={{ width: panelWidth }}
      >
        {
          /* Header/controls row: always render controls; header text optional */
        }
        <div className={cn("flex items-center justify-between px-2 py-2 relative")}> 
          <div className={cn(
            "flex items-center gap-2",
            settingsOpen ? "opacity-100" : (!showHeaderWhenCollapsed && !hovered ? "opacity-0" : "opacity-100")
          )}> 
            {header}
          </div>
          <div className="flex items-center gap-1" />
        </div>
        {/* Drag handle */}
        {enableResize && (pinned || hovered) && (
          <div
            onMouseDown={(e) => {
              if (e.button !== 0) return;
              dragState.current = { startX: e.clientX, startWidth: expandedAdjBase };
              const move = (ev: MouseEvent) => {
                if (!dragState.current) return;
                const delta = ev.clientX - dragState.current.startX;
                let next = dragState.current.startWidth + delta;
                next = Math.max(minExpandedWidth, Math.min(maxExpandedWidth, next));
                setUserExpandedWidth(next);
              };
              const up = () => {
                dragState.current = null;
                window.removeEventListener('mousemove', move);
                window.removeEventListener('mouseup', up);
              };
              window.addEventListener('mousemove', move);
              window.addEventListener('mouseup', up);
            }}
            className="absolute top-0 right-0 z-50 h-full w-1.5 cursor-col-resize select-none bg-transparent hover:bg-cyan-600/40"
            title="Drag to resize"
            aria-label="Drag to resize sidebar"
          />
        )}
  {settingsOpen && enableResize && (
          <SettingsPopover
            buttonRef={settingsBtnRef}
            onClose={() => setSettingsOpen(false)}
            resetWidth={() => setUserExpandedWidth(expandedWidth)}
            currentWidth={expandedAdj}
            sidebarScale={internalScale}
            setSidebarScale={(v)=>{ setInternalScale(v); try { localStorage.setItem((storageKey||'sidebar')+'.scale', String(v)); } catch {}; }}
            pinned={pinned}
            clickOnly={clickOnly}
            hidden={hidden}
          />
        )}
        <nav className="p-0">
          <ul className="space-y-1.5">
            {items.map((it) => {
              const active = pathname === it.href || (it.href !== "/spectrumx" && pathname.startsWith(it.href));
              const iconNode = React.isValidElement(it.icon)
                ? React.cloneElement(it.icon as any, {
                    style: { ...(it.icon as any)?.props?.style, ...iconStyle },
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
                        className={cn("flex-shrink-0 flex items-center justify-center")}
                        style={{ width: iconPx + 4, height: iconPx + 4 }}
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
                      style={_scale !== 1 ? { fontSize: controlSmall ? 10 * _scale : 12 * _scale } : undefined}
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

/** Watches a content element and reports a bounded height for the sidebar (content height + padding vs available viewport region). */
function DynamicHeightWatcher({ selector, offsetTop, footerHeight, onHeight }: { selector: string; offsetTop: number; footerHeight: number; onHeight: (h: number|null)=>void }) {
  React.useEffect(() => {
    const el = document.querySelector(selector) as HTMLElement | null;
    if (!el) return;
    const compute = () => {
      const rect = el.getBoundingClientRect();
      // Available viewport area height between headers and footer
      const viewportAvailable = window.innerHeight - offsetTop - footerHeight;
      const contentHeight = rect.height;
      const desired = Math.min(contentHeight, viewportAvailable);
      onHeight(desired);
    };
    compute();
    const ro = new ResizeObserver(() => compute());
    ro.observe(el);
    window.addEventListener('resize', compute);
    return () => { ro.disconnect(); window.removeEventListener('resize', compute); };
  }, [selector, offsetTop, footerHeight, onHeight]);
  return null;
}

// Floating settings popover rendered outside the sidebar panel (still within aside stacking context)
function SettingsPopover({ buttonRef, onClose, resetWidth, currentWidth, sidebarScale, setSidebarScale, pinned, clickOnly, hidden }: {
  buttonRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  resetWidth: () => void;
  currentWidth: number;
  sidebarScale: number;
  setSidebarScale: (v:number)=>void;
  pinned: boolean;
  clickOnly: boolean;
  hidden: boolean;
}) {
  const [pos, setPos] = React.useState<{top:number;left:number;width:number; locked?:boolean}>({ top: 0, left: 0, width: 192 });
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const dragRef = React.useRef<{startX:number;startY:number;origTop:number;origLeft:number}|null>(null);
  const [locked, setLocked] = React.useState<boolean>(() => {
    try { return localStorage.getItem('sidebar.settings.locked') !== '0'; } catch { return true; }
  });
  const firstRef = React.useRef<HTMLElement | null>(null);
  const lastRef = React.useRef<HTMLElement | null>(null);
  const [rightRailScale, setRightRailScale] = React.useState<number>(() => {
    try {
      const s = localStorage.getItem('rightRail.scale');
      if (s) {
        const num = Number(s); if (Number.isFinite(num) && num>=0.8 && num<=1.6) return num;
      }
    } catch {}
    return 1;
  });

  // Initial positioning (anchored to current viewport placement of button; does not update on scroll)
  React.useLayoutEffect(() => {
    // If a saved position exists use it
    try {
      const saved = localStorage.getItem('sidebar.settings.pos');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.top === 'number' && typeof parsed.left === 'number') {
          setPos(p => ({ ...p, top: parsed.top, left: parsed.left }));
          return;
        }
      }
    } catch {}
    const btn = buttonRef.current;
    const panelWidth = 192;
    const defaultTop = 100; // constant top independent of scroll
    let left = 140; // base left if button unavailable
    if (btn) {
      const rect = btn.getBoundingClientRect();
      const gap = 8;
      left = rect.right + gap;
      const vw = window.innerWidth;
      if (left + panelWidth + 8 > vw) {
        left = Math.max(rect.right + gap, vw - panelWidth - 8);
      }
    }
    setPos({ top: defaultTop, left, width: panelWidth });
  }, [buttonRef]);

  // Persist position
  React.useEffect(() => {
    if (pos.top && pos.left) {
      try { localStorage.setItem('sidebar.settings.pos', JSON.stringify({ top: pos.top, left: pos.left })); } catch {}
    }
  }, [pos.top, pos.left]);
  React.useEffect(()=>{ try { localStorage.setItem('sidebar.settings.locked', locked? '1':'0'); } catch {}; }, [locked]);

  React.useEffect(() => {
    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>('button, input, [href], [tabindex]:not([tabindex="-1"])');
        if (focusables.length) {
          firstRef.current = focusables[0] ?? null;
          lastRef.current = focusables[focusables.length - 1] ?? null;
          const firstEl = firstRef.current; const lastEl = lastRef.current;
          if (firstEl && lastEl) {
            if (e.shiftKey) {
              if (document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
            } else {
              if (document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
            }
          }
        }
      }
    };
    window.addEventListener('keydown', keyHandler);
    requestAnimationFrame(()=>{
      if (!panelRef.current) return;
      const el = panelRef.current.querySelector<HTMLElement>('button, input, [href], [tabindex]:not([tabindex="-1"])');
      el?.focus();
    });
    return () => { window.removeEventListener('keydown', keyHandler); };
  }, []);

  // Initialize sidebar scale from storage
  React.useEffect(()=>{
    try {
      const s = localStorage.getItem('sidebar.scale');
      if (s) {
        const num = Number(s); if (Number.isFinite(num) && num>0.3 && num<5) setSidebarScale(num);
      }
    } catch {}
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep internal state in sync if external events change rightRail.scale
  React.useEffect(() => {
    const handler = (e: Event) => {
      const ce = e as CustomEvent<{value:number}>;
      if (typeof ce.detail?.value === 'number') setRightRailScale(ce.detail.value);
    };
    window.addEventListener('rightRail:scale', handler as any);
    return () => window.removeEventListener('rightRail:scale', handler as any);
  }, []);

  const panel = (
    <div
      ref={panelRef}
      data-sidebar-settings-popover
      role="dialog" aria-modal="true" aria-labelledby="sidebar-settings-title" aria-describedby="sidebar-settings-desc"
      className={"fixed select-none z-[1200] max-w-[calc(100vw-1rem)] rounded-md border border-white/15 bg-neutral-900/92 backdrop-blur-xl px-3 py-2 text-[11px] shadow-[0_6px_32px_-4px_rgba(0,0,0,0.65)] ring-1 ring-black/40 animate-in fade-in " + (locked? 'cursor-default':'cursor-move')}
      style={{ top: pos.top, left: pos.left }}
      onMouseDown={(e) => {
        if (locked) return;
        // Only initiate drag if background panel (not interactive element) is target
        if (!(e.target instanceof HTMLElement)) return;
        const tag = e.target.tagName;
        if (['INPUT','BUTTON','LABEL'].includes(tag)) return; // allow interaction
        if (panelRef.current && !panelRef.current.contains(e.target)) return;
        dragRef.current = { startX: e.clientX, startY: e.clientY, origTop: pos.top, origLeft: pos.left };
        const move = (ev: MouseEvent) => {
          if (!dragRef.current) return;
          const dX = ev.clientX - dragRef.current.startX;
            const dY = ev.clientY - dragRef.current.startY;
          let nextTop = dragRef.current.origTop + dY;
          let nextLeft = dragRef.current.origLeft + dX;
          // bounds
          const vw = window.innerWidth; const vh = window.innerHeight; const w = panelRef.current?.offsetWidth || 200; const h = panelRef.current?.offsetHeight || 100;
          nextTop = Math.max(8, Math.min(vh - h - 8, nextTop));
          nextLeft = Math.max(8, Math.min(vw - w - 8, nextLeft));
          setPos(p => ({ ...p, top: nextTop, left: nextLeft }));
        };
        const up = () => {
          dragRef.current = null;
          window.removeEventListener('mousemove', move);
          window.removeEventListener('mouseup', up);
        };
        window.addEventListener('mousemove', move);
        window.addEventListener('mouseup', up);
      }}
    >
      <div className="flex items-stretch gap-3">
        <div className="flex flex-col justify-between py-0.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              title={pinned ? 'Unpin sidebar' : 'Pin sidebar'}
              aria-label={pinned ? 'Unpin sidebar' : 'Pin sidebar'}
              data-sidebar-settings-button
              onClick={() => { window.dispatchEvent(new CustomEvent('sidebar:togglePin')); }}
              className={"inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/5 text-gray-300 hover:bg-white/10 transition-colors " + (pinned ? 'text-cyan-400' : '')}
            >{pinned ? <Pin className="h-3.5 w-3.5" /> : <PinOff className="h-3.5 w-3.5" />}</button>
            <button
              type="button"
              title={clickOnly ? 'Autohide off (click to open)' : 'Autohide on (hover to open)'}
              aria-label={clickOnly ? 'Autohide off' : 'Autohide on'}
              data-sidebar-settings-button
              onClick={() => { window.dispatchEvent(new CustomEvent('sidebar:toggleAutohide')); }}
              className={"inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/5 text-gray-300 hover:bg-white/10 transition-colors " + (clickOnly ? 'text-cyan-400' : '')}
            >{clickOnly ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}</button>
            <button
              type="button"
              title="Hide sidebar"
              aria-label="Hide sidebar"
              data-sidebar-settings-button
              onClick={() => { window.dispatchEvent(new CustomEvent('sidebar:hide')); }}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/5 text-gray-300 hover:bg-white/10 transition-colors"
            ><LayoutPanelLeft className="h-3.5 w-3.5" /></button>
            <button
              type="button"
              title={locked? 'Unlock drag':'Lock position'}
              aria-label={locked? 'Unlock drag':'Lock position'}
              onClick={()=> setLocked(l=>!l)}
              className={"inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/5 text-gray-300 hover:bg-white/10 transition-colors " + (locked? 'text-cyan-400':'')}
            >{locked? <span className="text-[9px] font-semibold">L</span>:<span className="text-[9px] font-semibold">U</span>}</button>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <button
              type="button"
              onClick={() => { resetWidth(); try { localStorage.setItem('rightRail.scale','1'); localStorage.setItem('sidebar.scale','1'); } catch {}; window.dispatchEvent(new CustomEvent('rightRail:scale', { detail: { value: 1 } })); setSidebarScale(1); window.dispatchEvent(new CustomEvent('sidebar:scale', { detail: { value: 1 }})); }}
              className="rounded bg-neutral-800/70 hover:bg-neutral-700/70 px-2 py-1 text-[10px] text-gray-300"
            >Reset</button>
            <button
              type="button"
              onClick={onClose}
              className="rounded bg-cyan-600 px-2 py-1 text-[10px] font-medium text-white hover:bg-cyan-500"
            >Close</button>
          </div>
        </div>
        <div className="flex flex-col justify-center border-l border-white/10 pl-3 gap-2">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-medium text-gray-300 flex items-center gap-2">Sidebar
              <input
                type="range" min={0.8} max={1.4} step={0.05}
                value={sidebarScale}
                onChange={(e)=>{ const v = Number(e.target.value); setSidebarScale(v); window.dispatchEvent(new CustomEvent('sidebar:scale', { detail: { value: v }})); }}
                aria-label="Sidebar internal scale"
                className="accent-cyan-500"
              />
            </label>
            <label className="text-[10px] font-medium text-gray-300 flex items-center gap-2">Right Rail
              <input
                type="range"
                min={0.8}
                max={1.6}
                step={0.05}
                value={rightRailScale}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setRightRailScale(v);
                  try { localStorage.setItem('rightRail.scale', String(v)); } catch {}
                  window.dispatchEvent(new CustomEvent('rightRail:scale', { detail: { value: v } }));
                }}
                className="accent-cyan-500"
                aria-label="Right rail size"
              />
            </label>
            <div className="mt-1 flex items-center gap-2">
              <button
                type="button"
                className="rounded bg-neutral-800/70 hover:bg-neutral-700/70 px-2 py-1 text-[10px] text-gray-300"
                onClick={()=> setPos(p => ({ ...p, top: 8 }))}
                title="Snap modal to top"
              >Top</button>
              <button
                type="button"
                className="rounded bg-neutral-800/70 hover:bg-neutral-700/70 px-2 py-1 text-[10px] text-gray-300"
                onClick={()=> setPos(p => { const h = panelRef.current?.offsetHeight || 120; return { ...p, top: Math.max(8, window.innerHeight - h - 8) }; })}
                title="Snap modal to bottom"
              >Bottom</button>
            </div>
            <label className="text-[10px] font-medium text-gray-300 flex items-center gap-2">Top Offset
              <input
                type="range"
                min={0}
                max={window.innerHeight - 40}
                step={4}
                value={pos.top}
                onChange={(e)=> { const v = Number(e.target.value); setPos(p=> ({ ...p, top: v })); }}
                className="accent-cyan-500 flex-1"
                aria-label="Modal top offset"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(panel, document.body) : null;
}

export default Sidebar;
