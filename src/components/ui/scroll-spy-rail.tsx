"use client";
import React from "react";

export type SectionItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
  // Optional style hooks for colored themes per section
  classes?: {
    idle?: string; // applied when not active
    active?: string; // merged when active
  };
  dotClassName?: string; // color for the active indicator dot
};

export type SectionGroup = {
  label: string;
  labelClassName?: string; // e.g., text-orange-300
  items: SectionItem[];
};

export type ExtraAction = {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
  popover?: React.ReactNode; // optional hoverable content
};

export function ScrollSpyRail({
  sections,
  groups,
  extrasTop = [],
  className,
  offset = 90,
  compact = false,
  hideGroupLabels = false,
  style,
  sizeScale,
  bottomReserve = 120,
  minTop = 16,
  anchorAligned = false,
}: {
  // Back-compat: either provide a flat list of sections or grouped lists
  sections?: SectionItem[];
  groups?: SectionGroup[];
  extrasTop?: ExtraAction[];
  className?: string;
  offset?: number;
  compact?: boolean;
  hideGroupLabels?: boolean;
  style?: React.CSSProperties;
  /** Multiplier to scale button + icon sizes without editing component internals */
  sizeScale?: number; // If undefined, component will manage its own persistent scale
  /** Pixels reserved at bottom of viewport (e.g. Instafolio bottom header) so rail never intrudes */
  bottomReserve?: number;
  /** Minimum top offset to avoid hugging very top when compressed */
  minTop?: number;
  /** When true, anchor the rail's top to align with the first form section instead of vertical centering */
  anchorAligned?: boolean;
}) {
  const [active, setActive] = React.useState<string | null>(null);
  const [internalScale, setInternalScale] = React.useState(1);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [topPx, setTopPx] = React.useState<number | null>(null);

  // Initialize internal scale from localStorage only if sizeScale prop not provided
  React.useEffect(() => {
    if (typeof sizeScale !== 'undefined') return; // controlled externally
    try {
      const v = window.localStorage.getItem('rightRail.scale');
      if (v) {
        const num = Number(v);
        if (Number.isFinite(num) && num > 0.3 && num < 5) setInternalScale(num);
      }
    } catch {}
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{value:number}>;
      if (typeof custom.detail?.value === 'number') setInternalScale(custom.detail.value);
    };
    window.addEventListener('rightRail:scale', handler as any);
    return () => window.removeEventListener('rightRail:scale', handler as any);
  }, [sizeScale]);

  // Flatten groups to sections for observation/scrolling
  const flatSections = React.useMemo<SectionItem[]>(() => {
    if (Array.isArray(groups) && groups.length) {
      return groups.flatMap((g) => g.items);
    }
    return sections || [];
  }, [groups, sections]);

  React.useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { root: null, rootMargin: `-${offset}px 0px -45% 0px`, threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    const els = flatSections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [flatSections, offset]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  // Recalculate vertical placement to avoid bottom reserved region while staying visually centered
  const recalcTop = React.useCallback(() => {
    if (!containerRef.current) return;
    if (anchorAligned) {
      // Find first target section element on page (by first section id) and align with its top (minus a small offset)
      const firstId = (flatSections[0]?.id) || null;
      if (firstId) {
        const el = document.getElementById(firstId);
        if (el) {
          const rect = el.getBoundingClientRect();
            // offset relative to viewport top
          const scrollTop = window.scrollY;
          const candidate = rect.top + scrollTop - 10; // small breathing space
          setTopPx(Math.max(minTop, candidate));
          return;
        }
      }
      // fallback to minTop if no element found yet
      setTopPx(minTop);
      return;
    }
    // Default centered behavior
    const railH = containerRef.current.offsetHeight;
    const vh = window.innerHeight;
    const usable = Math.max(0, vh - bottomReserve);
    const ideal = (usable - railH) / 2; // center within usable space
    const nextTop = Math.max(minTop, Math.min(ideal, vh - bottomReserve - railH - 8));
    setTopPx(nextTop);
  }, [anchorAligned, bottomReserve, flatSections, minTop]);

  React.useLayoutEffect(() => { recalcTop(); }, [recalcTop, internalScale, sizeScale]);
  React.useEffect(() => {
    const handler = () => recalcTop();
    window.addEventListener('resize', handler);
    window.addEventListener('scroll', handler, { passive: true });
    return () => { window.removeEventListener('resize', handler); window.removeEventListener('scroll', handler); };
  }, [recalcTop]);

  // Base compact was 20px; +20% => 24px. Icons from 10px -> 12px.
  const effScale = (typeof sizeScale === 'number' ? sizeScale : internalScale) || 1;
  const _scale = effScale > 0 ? effScale : 1;
  const baseBtn = compact ? 24 : 20; // px
  const baseIcon = compact ? 12 : 10; // px
  const btnPx = Math.round(baseBtn * _scale);
  const iconPx = Math.round(baseIcon * _scale);
  const transition = 'width .18s ease, height .18s ease, background-color .18s ease, color .18s ease';
  const sizeBtnStyle: React.CSSProperties = { width: btnPx, height: btnPx, transition };
  const sizeIconStyle: React.CSSProperties = { width: iconPx, height: iconPx, transition };
  const sepW = compact ? "w-6" : "w-5"; // keep tailwind width for separator block height; visual scale mostly via buttons
  const pad = compact ? "p-0" : "p-0.5";

  return (
    <div
      ref={containerRef}
      className={"fixed right-4 z-40 " + (className || "")}
      style={{ ...style, top: topPx ?? undefined }}
      aria-label="Section navigation"
    >
      <div className={"flex flex-col items-center gap-1 rounded-full bg-black/15 " + pad + " ring-1 ring-white/10"}>
        {extrasTop.length > 0 && (
          <div className="flex flex-col items-center gap-2">
            {extrasTop.map((act) => (
              <div key={act.id} className={act.popover ? "group relative" : undefined}>
                <button
                  type="button"
                  title={act.label}
                  aria-label={act.label}
                  onClick={act.onClick}
                  className={"inline-flex items-center justify-center rounded-full text-gray-300 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"}
                  style={sizeBtnStyle}
                >
                  <span className="pointer-events-none flex items-center justify-center" style={sizeIconStyle}>{act.icon}</span>
                </button>
                {act.popover ? (
                  <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 whitespace-normal rounded-md border border-neutral-800 bg-[#0f0f0f] p-2.5 text-xs text-gray-200 shadow-xl group-hover:block">
                    {act.popover}
                  </div>
                ) : null}
              </div>
            ))}
            <div className={"my-0.5 h-px " + sepW + " bg-white/10"} />
          </div>
        )}

        {Array.isArray(groups) && groups.length
          ? groups.map((g, gi) => (
              <React.Fragment key={g.label + gi}>
                {gi > 0 && <div className={"my-0.5 h-px " + (compact ? "w-4" : "w-6") + " bg-white/10"} />}
                {!hideGroupLabels && (
                  <div className={"mb-0.5 text-[8px] uppercase tracking-wider opacity-80 " + (g.labelClassName || "text-gray-300")}>{g.label}</div>
                )}
                {g.items.map((s) => {
                  const isActive = active === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => scrollTo(s.id)}
                      title={s.label}
                      aria-label={s.label}
                      aria-current={isActive ? "true" : undefined}
                      className={
                        "relative inline-flex items-center justify-center rounded-full text-gray-300 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40" +
                        (s.classes?.idle ? ` ${s.classes.idle}` : "") +
                        (isActive ? ` bg-white/10 text-white ${s.classes?.active || ""}` : "")
                      }
                      style={sizeBtnStyle}
                    >
                      <span className="pointer-events-none flex items-center justify-center" style={sizeIconStyle}>{s.icon}</span>
                      {isActive && (
                        <span
                          className={
                            "absolute -left-2 rounded-full " + (compact ? "h-1.5 w-1.5" : "h-1.5 w-1.5") + " " + (s.dotClassName ? s.dotClassName : "bg-white/70")
                          }
                        />
                      )}
                    </button>
                  );
                })}
              </React.Fragment>
            ))
          : (sections || []).map((s) => {
              const isActive = active === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollTo(s.id)}
                  title={s.label}
                  aria-label={s.label}
                  aria-current={isActive ? "true" : undefined}
                  className={
                    "relative inline-flex items-center justify-center rounded-full text-gray-300 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40" +
                    (s.classes?.idle ? ` ${s.classes.idle}` : "") +
                    (isActive ? ` bg-white/10 text-white ${s.classes?.active || ""}` : "")
                  }
                  style={sizeBtnStyle}
                >
                  <span className="pointer-events-none flex items-center justify-center" style={sizeIconStyle}>{s.icon}</span>
                  {isActive && (
                    <span
                      className={
                        "absolute -left-2 rounded-full " + (compact ? "h-2 w-2" : "h-2 w-2") + " " + (s.dotClassName ? s.dotClassName : "bg-white/70")
                      }
                    />
                  )}
                </button>
              );
            })}
      </div>
    </div>
  );
}
