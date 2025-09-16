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
}: {
  // Back-compat: either provide a flat list of sections or grouped lists
  sections?: SectionItem[];
  groups?: SectionGroup[];
  extrasTop?: ExtraAction[];
  className?: string;
  offset?: number;
}) {
  const [active, setActive] = React.useState<string | null>(null);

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

  return (
    <div className={"fixed right-4 top-1/2 z-40 -translate-y-1/2 " + (className || "")} aria-label="Section navigation">
      <div className="flex flex-col items-center gap-1 rounded-full bg-black/15 p-0.5 ring-1 ring-white/10">
        {extrasTop.length > 0 && (
          <div className="flex flex-col items-center gap-2">
    {extrasTop.map((act) => (
              <div key={act.id} className={act.popover ? "group relative" : undefined}>
                <button
                  type="button"
                  title={act.label}
                  aria-label={act.label}
                  onClick={act.onClick}
      className="inline-flex h-5 w-5 items-center justify-center rounded-full text-gray-300 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
      <span className="pointer-events-none [&>svg]:h-2.5 [&>svg]:w-2.5">{act.icon}</span>
                </button>
                {act.popover ? (
      <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 whitespace-normal rounded-md border border-neutral-800 bg-[#0f0f0f] p-2.5 text-xs text-gray-200 shadow-xl group-hover:block">
                    {act.popover}
                  </div>
                ) : null}
              </div>
            ))}
    <div className="my-0.5 h-px w-5 bg-white/10" />
          </div>
        )}

        {Array.isArray(groups) && groups.length
          ? groups.map((g, gi) => (
              <React.Fragment key={g.label + gi}>
                {gi > 0 && <div className="my-0.5 h-px w-6 bg-white/10" />}
        <div className={"mb-0.5 text-[8px] uppercase tracking-wider opacity-80 " + (g.labelClassName || "text-gray-300")}>{g.label}</div>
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
    "relative inline-flex h-5 w-5 items-center justify-center rounded-full text-gray-300 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 " +
                        (s.classes?.idle ? ` ${s.classes.idle}` : "") +
                        (isActive ? ` bg-white/10 text-white ${s.classes?.active || ""}` : "")
                      }
                    >
          <span className="pointer-events-none [&>svg]:h-2.5 [&>svg]:w-2.5">{s.icon}</span>
                      {isActive && (
                        <span
                          className={
            "absolute -left-2 h-1.5 w-1.5 rounded-full " + (s.dotClassName ? s.dotClassName : "bg-white/70")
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
                    "relative inline-flex h-6 w-6 items-center justify-center rounded-full text-gray-300 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 " +
                    (s.classes?.idle ? ` ${s.classes.idle}` : "") +
                    (isActive ? ` bg-white/10 text-white ${s.classes?.active || ""}` : "")
                  }
                >
                  <span className="pointer-events-none [&>svg]:h-3 [&>svg]:w-3">{s.icon}</span>
                  {isActive && (
                    <span
                      className={
                        "absolute -left-2 h-2 w-2 rounded-full " + (s.dotClassName ? s.dotClassName : "bg-white/70")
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
