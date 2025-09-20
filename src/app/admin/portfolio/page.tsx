"use client";
import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Eye, EyeOff, Settings, Brain, Maximize2, Minimize2, Home, Layers, Info, BarChart2, BookOpen, Wrench, Image as ImageIcon, Briefcase, Mail, Plus, Trash2, ChevronDown, ChevronRight } from "lucide-react";
import { ScrollSpyRail } from "@/components/ui/scroll-spy-rail";
import { IconButton } from "@/components/ui/icon-button";
import { useCollapsedSections } from "@/components/providers/CollapsedSectionsProvider";
import type { PortfolioData, Project, Experience } from "@/types/portfolio";

const emptyData: PortfolioData = {
  site: { brand: "AY", tagline: "PRODUCT  x  STRATEGY  x  OUTCOMES", title: "Ahmad Yousuf", description: "Product Manager with a decade of experience across multiple industries—focused on discovery, strategy, and delivering outcomes.", footerYear: new Date().getFullYear() },
  hero: { eyebrow: "IN PRODUCT MANAGEMENT", phrases: ["Building Products with Purpose", "From Discovery to Outcomes", "Strategy × Execution × People"], subline: "in Product Management", typeScalePct: 100, sublineScalePct: 100, ctas: [{ label: "View Projects", href: "#projects", primary: true }, { label: "Contact Me", href: "#contact" }] },
  about: { title: "", paragraphs: [] },
  stats: [],
  education: [],
  skills: [],
  social: { linkedin: "", github: "" },
  embed: { enabled: true, url: "/api/portfolio/html", helperText: "If the embedded page doesn't load,", helperLinkLabel: "open it in a new tab", helperHref: "/api/portfolio/html", profileName: "Ahmad Yousuf", profileTitle: "Product Manager", profileAvatar: "/logo1.png" },
  projects: [],
  experiences: [],
  contact: { email: "", description: "", calendly: "" },
};

export default function AdminPortfolioPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [data, setData] = useState<PortfolioData>(emptyData);
  const [token, setToken] = useState<string>("");
  const [showToken, setShowToken] = useState(false);
  const [serverHasToken, setServerHasToken] = useState<boolean | null>(null);
  const [compressedMode, setCompressedMode] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [tempToken, setTempToken] = useState<string>("");
  const [rightRailScale, setRightRailScale] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const v = Number(localStorage.getItem('rightRail.scale') || '1');
      return Number.isFinite(v) && v >= 0.5 && v <= 2 ? v : 1;
    }
    return 1;
  });

  // Use the shared collapsed sections hook
  const { isCollapsed, toggleCollapsed } = useCollapsedSections();

  useEffect(() => {
    const t = localStorage.getItem("adminToken") || "";
    setToken(t);
  const rs = localStorage.getItem('rightRail.scale');
  if (rs) {
    const n = Number(rs); if (Number.isFinite(n) && n >= 0.5 && n <= 2) setRightRailScale(n);
  }
  const cm = localStorage.getItem("portfolioCompressedMode");
  if (cm) setCompressedMode(cm === "1");
  }, []);
  useEffect(() => {
    if (token) localStorage.setItem("adminToken", token);
  }, [token]);
  useEffect(() => {
    const handler = (e: any) => {
      const val = e?.detail?.value;
      if (Number.isFinite(val)) setRightRailScale(val);
    };
    window.addEventListener('rightRail:scale', handler);
    return () => window.removeEventListener('rightRail:scale', handler);
  }, []);
  useEffect(() => {
    // Keep modal input in sync with current token
    setTempToken(token || "");
  }, [token]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("/api/portfolio", { cache: "no-store" });
        const json = await res.json();
        if (mounted) setData(json);
      } catch {
        // noop
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Section style helpers: when collapsed, reduce padding and header bottom margin; keep text left and vertically centered
  const sectionClass = (id: string, accentClass: string) =>
    `rounded-md border-l-2 ${accentClass} border border-neutral-800 bg-neutral-900/60 ${isCollapsed(id) ? "p-1.5" : "p-2.5"}`;
  const headerClass = (id: string, tintBgClass: string) =>
    `relative flex items-center justify-between ${isCollapsed(id) ? "mb-0 min-h-[2rem]" : "mb-2"} rounded-sm px-1.5 ${tintBgClass} before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08),rgba(255,255,255,0))]`;

  // Title gradient per accent for subtle reflection effect
  const titleClass = (id: string) => {
    if (["contact", "hero", "stats"].includes(id)) {
      return "text-transparent bg-clip-text bg-gradient-to-b from-orange-300 to-orange-500/80 drop-shadow";
    }
    if (["embed", "about"].includes(id)) {
      return "text-transparent bg-clip-text bg-gradient-to-b from-green-300 to-green-500/80 drop-shadow";
    }
    return "text-transparent bg-clip-text bg-gradient-to-b from-pink-300 to-pink-500/80 drop-shadow";
  };

  // Check if server has ADMIN_TOKEN configured
  useEffect(() => {
    let mounted = true;
    fetch("/api/admin-token", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => {
        if (mounted) setServerHasToken(Boolean(j?.set));
      })
      .catch(() => {
        if (mounted) setServerHasToken(null);
      });
    return () => {
      mounted = false;
    };
  }, []);

  async function onSave() {
    setSaving(true);
    try {
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token || ""}`,
        },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(`Save failed: ${res.status} ${err?.error || ""}`);
        return;
      }
      
      // Force refresh of cached data by triggering a re-fetch
      const refreshPromises = [];
      
      // Force refresh the main portfolio API
      refreshPromises.push(
        fetch("/api/portfolio", { 
          cache: "no-store",
          headers: { "Cache-Control": "no-cache" }
        })
      );
      
      // Force refresh the HTML API for VersionKAZ
      refreshPromises.push(
        fetch("/api/portfolio/html", { 
          cache: "no-store",
          headers: { "Cache-Control": "no-cache" }
        })
      );

      // Wait for both refresh requests
      await Promise.allSettled(refreshPromises);
      
      // Broadcast a custom event to notify other components to refresh
      window.dispatchEvent(new CustomEvent('portfolio-updated', { 
        detail: { timestamp: Date.now() } 
      }));
      
      alert("Saved! Changes should now be visible in VersionKAZ and VersionN1.");
    } catch (e) {
      alert("Network error while saving.");
    } finally {
      setSaving(false);
    }
  }

  // Build token popover content (used in right-side rail)
  const tokenPopover = (
    <div className="w-[380px]">
      <div className="mb-2 flex items-center justify-between">
        <div className="text-xs font-semibold text-gray-200">Token Settings</div>
        {serverHasToken !== null && (
          <span
            title={serverHasToken ? "Server token is set" : "Server token not set"}
            className={
              "inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] " +
              (serverHasToken
                ? "bg-green-900/30 text-green-300 ring-1 ring-green-700/60"
                : "bg-yellow-900/30 text-yellow-300 ring-1 ring-yellow-700/60")
            }
          >
            {serverHasToken ? "Server: SET" : "Server: NOT SET"}
          </span>
        )}
      </div>
      
      {!serverHasToken && (
        <div className="mb-3 rounded bg-yellow-900/20 border border-yellow-700/30 p-2">
          <div className="text-[10px] text-yellow-300 font-medium mb-1">Production Setup Required</div>
          <div className="text-[9px] text-yellow-200 leading-relaxed">
            For production (Vercel), set <code className="bg-black/30 px-1 rounded">ADMIN_TOKEN</code> environment variable in your Vercel dashboard under Settings → Environment Variables.
          </div>
        </div>
      )}
      
      <label className="block text-[11px] text-gray-400">Admin token</label>
      <div className="relative mt-1">
        <input
          type={showToken ? "text" : "password"}
          value={tempToken}
          onChange={(e) => setTempToken(e.target.value)}
          placeholder={serverHasToken ? "Enter your admin token" : "No server token configured"}
          className="w-full pr-8 rounded-md bg-neutral-800 px-3 py-1.5 text-sm outline-none ring-1 ring-neutral-700 focus:ring-cyan-500"
        />
        <button
          type="button"
          aria-label={showToken ? "Hide token" : "Show token"}
          onClick={() => setShowToken((v) => !v)}
          className="absolute inset-y-0 right-1.5 my-auto inline-flex h-6 w-6 items-center justify-center rounded hover:bg-neutral-700/60 text-gray-300"
        >
          {showToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-[10px] text-gray-500">Stored locally in your browser</span>
        <button
          type="button"
          onClick={() => setToken(tempToken)}
          className="rounded-md bg-cyan-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-cyan-500"
        >
          Set Token
        </button>
      </div>
      
      {serverHasToken && (
        <div className="mt-2 text-[9px] text-green-200 bg-green-900/20 border border-green-700/30 rounded p-2">
          ✓ Server token is configured. Enter your token above to access admin features.
        </div>
      )}
    </div>
  );

  const sectionNav = null;

  // Observe section visibility (for sidebar highlight) - must stay before any early returns
  useEffect(() => {
    if (!compressedMode) return;
    const ids = ["hero","embed","about","stats","education","skills","projects","experience","contact"];
    const elements = ids.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!elements.length) return; // avoid setting observer during initial loading skeleton
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a,b) => (a.boundingClientRect.top - b.boundingClientRect.top));
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [compressedMode]);

  // Editor mutation helpers
  function patchProject(index: number, patch: Partial<Project>) {
    setData((d) => {
      const projects = d.projects.slice();
      projects[index] = { ...projects[index], ...patch } as Project;
      return { ...d, projects };
    });
  }
  function removeProject(index: number) {
    setData((d) => {
      const projects = d.projects.slice();
      projects.splice(index, 1);
      return { ...d, projects };
    });
  }
  function patchEdu(index: number, patch: Partial<{ period: string; title: string; institution: string; location: string; skills: string[] }>) {
    setData((d) => {
      const education = (d.education || []).slice();
      education[index] = { ...education[index], ...patch } as any;
      return { ...d, education };
    });
  }
  function removeEdu(index: number) {
    setData((d) => {
      const education = (d.education || []).slice();
      education.splice(index, 1);
      return { ...d, education };
    });
  }
  function patchSkill(index: number, patch: Partial<{ number: string; title: string; text: string }>) {
    setData((d) => {
      const skills = (d.skills || []).slice();
      skills[index] = { ...skills[index], ...patch } as any;
      return { ...d, skills };
    });
  }
  function removeSkill(index: number) {
    setData((d) => {
      const skills = (d.skills || []).slice();
      skills.splice(index, 1);
      return { ...d, skills };
    });
  }
  function patchCta(index: number, patch: Partial<{ label: string; href: string; primary?: boolean }>) {
    setData((d) => {
      const ctas = (d.hero.ctas || []).slice();
      ctas[index] = { ...ctas[index], ...patch } as any;
      return { ...d, hero: { ...d.hero, ctas } };
    });
  }
  function removeCta(index: number) {
    setData((d) => {
      const ctas = (d.hero.ctas || []).slice();
      ctas.splice(index, 1);
      return { ...d, hero: { ...d.hero, ctas } };
    });
  }
  function patchExp(index: number, patch: Partial<Experience>) {
    setData((d) => {
      const experiences = d.experiences.slice();
      experiences[index] = { ...experiences[index], ...patch } as Experience;
      return { ...d, experiences };
    });
  }
  function removeExp(index: number) {
    setData((d) => {
      const experiences = d.experiences.slice();
      experiences.splice(index, 1);
      return { ...d, experiences };
    });
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8">
        <p className="text-sm text-gray-300">Loading...</p>
      </div>
    );
  }

  return (
    <>
  <div className={"mx-auto max-w-6xl px-3 pr-[calc(0.5cm+28px)] py-6 text-[13px] " + (compressedMode ? "compressed-admin" : "") }>
  {/* Save Button - Fixed at top */}
  <div className="sticky top-4 z-50 mb-6 flex justify-end">
    <button
      onClick={onSave}
      disabled={saving}
      className={
        "rounded-md px-4 py-2 text-sm font-medium transition " +
        (saving
          ? "bg-gray-600 text-gray-400 cursor-not-allowed"
          : "bg-cyan-600 text-white hover:bg-cyan-500 shadow-lg")
      }
    >
      {saving ? "Saving..." : "💾 Save Portfolio"}
    </button>
  </div>

      {/* Slim vertical rail placed closer to scrollbar */}
      <ScrollSpyRail
        className="right-2"
        compact
        hideGroupLabels
        sizeScale={rightRailScale}
  anchorAligned
        groups={[
          {
            label: "Profile",
            labelClassName: "text-orange-300",
            items: [
              { id: "contact", label: "Contact", icon: <Mail />, classes: { active: "ring-1 ring-orange-500/40", idle: "text-orange-300" }, dotClassName: "bg-orange-400" },
              { id: "hero", label: "Hero", icon: <Home />, classes: { active: "ring-1 ring-orange-500/40", idle: "text-orange-300" }, dotClassName: "bg-orange-400" },
              { id: "stats", label: "Stats", icon: <Info />, classes: { active: "ring-1 ring-orange-500/40", idle: "text-orange-300" }, dotClassName: "bg-orange-400" },
            ],
          },
          {
            label: "INFO",
            labelClassName: "text-green-300",
            items: [
              { id: "embed", label: "Embed", icon: <Layers />, classes: { active: "ring-1 ring-green-500/40", idle: "text-green-300" }, dotClassName: "bg-green-400" },
              { id: "about", label: "About", icon: <BookOpen />, classes: { active: "ring-1 ring-green-500/40", idle: "text-green-300" }, dotClassName: "bg-green-400" },
            ],
          },
          {
            label: "Work",
            labelClassName: "text-pink-300",
            items: [
              { id: "experience", label: "Experience", icon: <Briefcase />, classes: { active: "ring-1 ring-pink-500/40", idle: "text-pink-300" }, dotClassName: "bg-pink-400" },
              { id: "projects", label: "Projects", icon: <ImageIcon />, classes: { active: "ring-1 ring-pink-500/40", idle: "text-pink-300" }, dotClassName: "bg-pink-400" },
              { id: "skills", label: "Skills", icon: <Wrench />, classes: { active: "ring-1 ring-pink-500/40", idle: "text-pink-300" }, dotClassName: "bg-pink-400" },
              { id: "education", label: "Education", icon: <BarChart2 />, classes: { active: "ring-1 ring-pink-500/40", idle: "text-pink-300" }, dotClassName: "bg-pink-400" },
            ],
          },
        ]}
        offset={90}
      />
  <div className="space-y-[0.5cm]">
      {/* PROFILE */}
      {/* Contact */}
      <section id="contact" className={sectionClass("contact", "border-l-orange-500/60")}>
        <div className={headerClass("contact", "bg-orange-500/5")}>
          <h2 className={`text-base font-semibold tracking-tight text-left ${titleClass("contact")}`}>Contact</h2>
          <button aria-label={isCollapsed("contact") ? "Expand" : "Collapse"} onClick={() => toggleCollapsed("contact")} className="inline-flex h-7 w-7 items-center justify-center rounded hover:bg-neutral-800/60 text-gray-300">
            {isCollapsed("contact") ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
        {!isCollapsed("contact") && (
          <>
            <div className="grid gap-2 md:grid-cols-4">
              <LabeledInput label="Contact email" value={data.contact.email || ""} onChange={(v) => setData((d) => ({ ...d, contact: { ...d.contact, email: v } }))} />
              <LabeledInput label="Calendly URL" value={data.contact.calendly || ""} onChange={(v) => setData((d) => ({ ...d, contact: { ...d.contact, calendly: v } }))} />
              <LabeledInput label="LinkedIn URL" value={data.social?.linkedin || ""} onChange={(v)=> setData((d)=> ({ ...d, social: { ...(d.social||{}), linkedin: v } }))} />
              <LabeledInput label="GitHub URL" value={data.social?.github || ""} onChange={(v)=> setData((d)=> ({ ...d, social: { ...(d.social||{}), github: v } }))} />
            </div>
            <div className="mt-2">
              <LabeledInput label="Description" value={data.contact.description || ""} onChange={(v) => setData((d) => ({ ...d, contact: { ...d.contact, description: v } }))} />
            </div>
          </>
        )}
      </section>

      {/* Hero */}
      <section id="hero" className={sectionClass("hero", "border-l-orange-500/60")}>
        <div className={headerClass("hero", "bg-orange-500/5")}>
          <h2 className={`text-base font-semibold tracking-tight text-left ${titleClass("hero")}`}>Hero</h2>
          <button aria-label={isCollapsed("hero") ? "Expand" : "Collapse"} onClick={() => toggleCollapsed("hero")} className="inline-flex h-7 w-7 items-center justify-center rounded hover:bg-neutral-800/60 text-gray-300">
            {isCollapsed("hero") ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
        {!isCollapsed("hero") && (
          <>
        <div className="mb-3 grid gap-2 md:grid-cols-3 lg:grid-cols-5">
          <LabeledInput label="Brand" value={data.site?.brand || ""} onChange={(v) => setData((d) => ({ ...d, site: { ...(d.site||{}), brand: v } }))} />
          <LabeledInput label="Tagline" value={data.site?.tagline || ""} onChange={(v) => setData((d) => ({ ...d, site: { ...(d.site||{}), tagline: v } }))} />
          <LabeledInput label="Site Title" value={data.site?.title || ""} onChange={(v) => setData((d) => ({ ...d, site: { ...(d.site||{}), title: v } }))} />
          <LabeledInput label="Site Description" value={data.site?.description || ""} onChange={(v) => setData((d) => ({ ...d, site: { ...(d.site||{}), description: v } }))} />
          <LabeledInput label="Footer Year" value={String(data.site?.footerYear || "")} onChange={(v) => setData((d) => ({ ...d, site: { ...(d.site||{}), footerYear: Number(v)||new Date().getFullYear() } }))} />
        </div>
        <div className="grid gap-2 md:grid-cols-3 lg:grid-cols-5">
          <LabeledInput label="Eyebrow" value={data.hero.eyebrow} onChange={(v) => setData((d) => ({ ...d, hero: { ...d.hero, eyebrow: v } }))} />
          <LabeledInput label="Subline" value={data.hero.subline || ""} onChange={(v) => setData((d) => ({ ...d, hero: { ...d.hero, subline: v } }))} placeholder="in Product Management" />
          <LabeledInput label="Typewriter Size %" value={String(Number.isFinite(data.hero.typeScalePct as any) ? data.hero.typeScalePct : 100)} onChange={(v) => setData((d) => ({ ...d, hero: { ...d.hero, typeScalePct: Math.max(50, Math.min(200, Number(v) || 100)) } }))} placeholder="e.g., 80 for 80%" />
          <LabeledInput label="Subline Size %" value={String(Number.isFinite(data.hero.sublineScalePct as any) ? data.hero.sublineScalePct : 100)} onChange={(v) => setData((d) => ({ ...d, hero: { ...d.hero, sublineScalePct: Math.max(50, Math.min(200, Number(v) || 100)) } }))} placeholder="e.g., 90 for 90%" />
          <LabeledInput label="Avatar URL (optional)" value={data.hero.avatar || ""} onChange={(v) => setData((d) => ({ ...d, hero: { ...d.hero, avatar: v } }))} placeholder="/ay/ahmad.jpg" />
        </div>

        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[11px] text-gray-400">Typewriter phrases</span>
            <IconButton title="Add phrase" onClick={() => setData((d) => ({ ...d, hero: { ...d.hero, phrases: [...(d.hero.phrases || []), "New phrase"] } }))} icon={<Plus />} />
          </div>
          <div className="space-y-1.5">
            {(data.hero.phrases || []).map((p, i) => (
              <div key={i} className="flex items-center gap-2">
                <input value={p} onChange={(e) => { const val = e.target.value; setData((d) => { const phrases = [...(d.hero.phrases || [])]; phrases[i] = val; return { ...d, hero: { ...d.hero, phrases } }; }); }} className="flex-1 rounded bg-neutral-800 px-2.5 py-1.5 text-[13px] outline-none ring-1 ring-neutral-700 focus:ring-cyan-500" />
                <IconButton title="Remove" variant="danger" onClick={() => setData((d) => { const phrases = [...(d.hero.phrases || [])]; phrases.splice(i, 1); return { ...d, hero: { ...d.hero, phrases } }; })} icon={<Trash2 />} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[11px] text-gray-400">Hero CTAs</span>
            <IconButton title="Add CTA" onClick={() => setData((d) => ({ ...d, hero: { ...d.hero, ctas: [ ...(d.hero.ctas || []), { label: "Explore My Work", href: "#projects", primary: (d.hero.ctas || []).length === 0 } ] } }))} icon={<Plus />} />
          </div>
          <div className="space-y-1.5">
            {(data.hero.ctas || []).map((c, i) => (
              <div key={i} className="grid gap-2 sm:grid-cols-5 items-end">
                <LabeledInput label="Label" value={c.label} onChange={(v) => patchCta(i, { label: v })} />
                <LabeledInput label="Href" value={c.href} onChange={(v) => patchCta(i, { href: v })} />
                <label className="flex items-center gap-2 text-xs text-gray-300">
                  <input type="checkbox" checked={!!c.primary} onChange={(e) => patchCta(i, { primary: e.target.checked })} />
                  Primary
                </label>
                <div className="sm:col-span-2 flex justify-end">
                  <IconButton title="Remove CTA" variant="danger" onClick={() => removeCta(i)} icon={<Trash2 />} />
                </div>
              </div>
            ))}
          </div>
        </div>
        {data.hero.avatar ? (
          <div className="mt-2">
            <div className="mb-1 text-[11px] text-gray-400">Avatar preview</div>
            <div className="relative h-20 w-20 overflow-hidden rounded-full ring-1 ring-neutral-800">
              <Image src={data.hero.avatar} alt="" fill className="object-cover" />
            </div>
          </div>
        ) : null}
          </>
        )}
      </section>

      {/* Stats */}
      <section id="stats" className={sectionClass("stats", "border-l-orange-500/60")}>
        <div className={headerClass("stats", "bg-orange-500/5")}>
          <h2 className={`text-base font-semibold tracking-tight text-left ${titleClass("stats")}`}>Stats</h2>
          <button aria-label={isCollapsed("stats") ? "Expand" : "Collapse"} onClick={() => toggleCollapsed("stats")} className="inline-flex h-7 w-7 items-center justify-center rounded hover:bg-neutral-800/60 text-gray-300">
            {isCollapsed("stats") ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
        {!isCollapsed("stats") && (
          <>
        <div className="mb-3 flex items-center justify-end">
          <IconButton title="Add stat" onClick={()=> setData((d)=> ({ ...d, stats: [ ...(d.stats||[]), { label: "Label", percent: 0 } ] }))} icon={<Plus />} />
        </div>
        <div className="space-y-2.5">
          {(data.stats||[]).map((s, i)=> (
            <div key={i} className="grid gap-2 sm:grid-cols-3 items-end">
              <LabeledInput label="Label" value={s.label} onChange={(v)=> setData((d)=>{ const arr=[...(d.stats||[])]; const curr = arr[i] || { label: "", percent: 0 }; arr[i] = { label: v, percent: Number(curr.percent)||0 }; return { ...d, stats: arr as Array<{label:string;percent:number}> }; })} />
              <LabeledInput label="Percent" value={String(s.percent)} onChange={(v)=> setData((d)=>{ const arr=[...(d.stats||[])]; const curr = arr[i] || { label: "", percent: 0 }; arr[i] = { label: String((curr as any).label||""), percent: Number(v)||0 }; return { ...d, stats: arr as Array<{label:string;percent:number}> }; })} />
              <div className="flex justify-end">
                <IconButton title="Remove" variant="danger" onClick={()=> setData((d)=>{ const arr=[...(d.stats||[])]; arr.splice(i,1); return { ...d, stats: arr }; })} icon={<Trash2 />} />
              </div>
            </div>
          ))}
        </div>
          </>
        )}
      </section>

      {/* DESCRIPTION */}
      {/* Embed */}
      <section id="embed" className={sectionClass("embed", "border-l-green-500/60")}>
        <div className={headerClass("embed", "bg-green-500/5")}>
          <h2 className={`text-base font-semibold tracking-tight text-left ${titleClass("embed")}`}>Embedded View (KAZ Template)</h2>
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 text-[11px] text-gray-300">
              <input type="checkbox" checked={!!data.embed?.enabled} onChange={(e) => setData((d) => ({ ...d, embed: { ...(d.embed||{}), enabled: e.target.checked } }))} />
              Enabled
            </label>
            <button aria-label={isCollapsed("embed") ? "Expand" : "Collapse"} onClick={() => toggleCollapsed("embed")} className="inline-flex h-7 w-7 items-center justify-center rounded hover:bg-neutral-800/60 text-gray-300">
              {isCollapsed("embed") ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {!isCollapsed("embed") && (
          <>
        <div className="grid gap-2 md:grid-cols-3 lg:grid-cols-4">
          <LabeledInput label="Embed URL" value={data.embed?.url || ""} onChange={(v)=> setData((d)=> ({ ...d, embed: { ...(d.embed||{}), url: v } }))} />
          <LabeledInput label="Helper Text" value={data.embed?.helperText || ""} onChange={(v)=> setData((d)=> ({ ...d, embed: { ...(d.embed||{}), helperText: v } }))} />
          <LabeledInput label="Helper Link Label" value={data.embed?.helperLinkLabel || ""} onChange={(v)=> setData((d)=> ({ ...d, embed: { ...(d.embed||{}), helperLinkLabel: v } }))} />
          <LabeledInput label="Helper Link Href" value={data.embed?.helperHref || ""} onChange={(v)=> setData((d)=> ({ ...d, embed: { ...(d.embed||{}), helperHref: v } }))} />
          <LabeledInput label="Profile Name" value={data.embed?.profileName || ""} onChange={(v)=> setData((d)=> ({ ...d, embed: { ...(d.embed||{}), profileName: v } }))} />
          <LabeledInput label="Profile Title" value={data.embed?.profileTitle || ""} onChange={(v)=> setData((d)=> ({ ...d, embed: { ...(d.embed||{}), profileTitle: v } }))} />
          <LabeledInput label="Profile Avatar" value={data.embed?.profileAvatar || ""} onChange={(v)=> setData((d)=> ({ ...d, embed: { ...(d.embed||{}), profileAvatar: v } }))} placeholder="/logo1.png" />
        </div>
        {data.embed?.profileAvatar ? (
          <div className="mt-2">
            <div className="mb-1 text-[11px] text-gray-400">Avatar preview</div>
            <div className="relative h-14 w-14 overflow-hidden rounded-full ring-1 ring-neutral-800">
              <Image src={data.embed.profileAvatar} alt="" fill className="object-cover" />
            </div>
          </div>
        ) : null}
          </>
        )}
      </section>

      {/* About */}
      <section id="about" className={sectionClass("about", "border-l-green-500/60")}>
        <div className={headerClass("about", "bg-green-500/5")}>
          <h2 className={`text-base font-semibold tracking-tight text-left ${titleClass("about")}`}>About</h2>
          <button aria-label={isCollapsed("about") ? "Expand" : "Collapse"} onClick={() => toggleCollapsed("about")} className="inline-flex h-7 w-7 items-center justify-center rounded hover:bg-neutral-800/60 text-gray-300">
            {isCollapsed("about") ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
        {!isCollapsed("about") && (
          <>
        <LabeledInput label="Title" value={data.about?.title || ""} onChange={(v) => setData((d) => ({ ...d, about: { ...(d.about||{}), title: v } }))} />
        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[11px] text-gray-400">Paragraphs</span>
            <IconButton title="Add paragraph" onClick={() => setData((d)=>({ ...d, about: { ...(d.about||{}), paragraphs: [ ...(d.about?.paragraphs||[]), "" ] } }))} icon={<Plus />} />
          </div>
          <div className="space-y-1.5">
            {(data.about?.paragraphs||[]).map((t,i)=> (
              <div key={i} className="flex items-start gap-2">
                <textarea value={t} onChange={(e)=> setData((d)=>{ const arr=[...(d.about?.paragraphs||[])]; arr[i]=e.target.value; return { ...d, about: { ...(d.about||{}), paragraphs: arr } }; })} rows={3} className="flex-1 rounded bg-neutral-800 px-2.5 py-1.5 text-[13px] outline-none ring-1 ring-neutral-700 focus:ring-cyan-500" />
                <IconButton title="Remove" variant="danger" onClick={()=> setData((d)=>{ const arr=[...(d.about?.paragraphs||[])]; arr.splice(i,1); return { ...d, about: { ...(d.about||{}), paragraphs: arr } }; })} icon={<Trash2 />} />
              </div>
            ))}
          </div>
        </div>
          </>
        )}
      </section>

      {/* WORK */}
      {/* Experience */}
      <section id="experience" className={sectionClass("experience", "border-l-pink-500/60")}>
        <div className={headerClass("experience", "bg-pink-500/5")}>
          <h2 className={`text-base font-semibold tracking-tight text-left ${titleClass("experience")}`}>Experience</h2>
          <div className="flex items-center gap-2">
            <button aria-label={isCollapsed("experience") ? "Expand" : "Collapse"} onClick={() => toggleCollapsed("experience")} className="inline-flex h-7 w-7 items-center justify-center rounded hover:bg-neutral-800/60 text-gray-300">
              {isCollapsed("experience") ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {!isCollapsed("experience") && (
          <>
        <div className="mb-3 flex items-center justify-end">
          <IconButton title="Add experience" onClick={() => setData((d) => ({ ...d, experiences: [...d.experiences, { company: "New Co", role: "Role", period: "YYYY–YYYY", bullets: [""] }] }))} icon={<Plus />} />
        </div>
        <div className="space-y-3.5">
          {data.experiences.map((e, idx) => (
            <div key={idx} className="rounded border border-neutral-800 p-2.5">
              <div className="grid gap-2 sm:grid-cols-3">
                <LabeledInput label="Company" value={e.company} onChange={(v) => patchExp(idx, { company: v })} />
                <LabeledInput label="Role" value={e.role} onChange={(v) => patchExp(idx, { role: v })} />
                <LabeledInput label="Period" value={e.period} onChange={(v) => patchExp(idx, { period: v })} />
              </div>
              <div className="mt-1.5">
                <div className="mb-1 text-xs text-gray-400">Bullets</div>
                <div className="space-y-2">
                  {e.bullets.map((b, bi) => (
                    <div key={bi} className="flex items-center gap-2">
                      <input value={b} onChange={(ev) => { const value = ev.target.value; setData((d) => { const experiences = d.experiences.slice(); const curr = (experiences[idx] || e) as Experience; const bullets = (curr.bullets ? curr.bullets.slice() : []); bullets[bi] = value; experiences[idx] = { ...curr, bullets } as Experience; return { ...d, experiences }; }); }} className="flex-1 rounded bg-neutral-800 px-2.5 py-1.5 text-[13px] outline-none ring-1 ring-neutral-700 focus:ring-cyan-500" />
                      <IconButton title="Remove" variant="danger" onClick={() => { setData((d) => { const experiences = d.experiences.slice(); const curr = (experiences[idx] || e) as Experience; const bullets = (curr.bullets ? curr.bullets.slice() : []); bullets.splice(bi, 1); experiences[idx] = { ...curr, bullets } as Experience; return { ...d, experiences }; }); }} icon={<Trash2 />} />
                    </div>
                  ))}
                </div>
                <div className="mt-1">
                  <IconButton title="Add bullet" onClick={() => setData((d) => { const experiences = d.experiences.slice(); const curr = (experiences[idx] || e) as Experience; experiences[idx] = { ...curr, bullets: [...(curr.bullets || []), ""] } as Experience; return { ...d, experiences }; })} icon={<Plus />} />
                </div>
              </div>
              <div className="mt-1.5">
                <IconButton title="Remove experience" variant="danger" onClick={() => removeExp(idx)} icon={<Trash2 />} />
              </div>
            </div>
          ))}
        </div>
          </>
        )}
      </section>

      {/* Projects */}
      <section id="projects" className={sectionClass("projects", "border-l-pink-500/60")}>
        <div className={headerClass("projects", "bg-pink-500/5")}>
          <h2 className={`text-base font-semibold tracking-tight text-left ${titleClass("projects")}`}>Projects</h2>
          <button aria-label={isCollapsed("projects") ? "Expand" : "Collapse"} onClick={() => toggleCollapsed("projects")} className="inline-flex h-7 w-7 items-center justify-center rounded hover:bg-neutral-800/60 text-gray-300">
            {isCollapsed("projects") ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
        {!isCollapsed("projects") && (
          <>
        <div className="mb-3 flex items-center justify-end">
          <IconButton title="Add project" onClick={() => setData((d) => ({ ...d, projects: [ ...d.projects, { id: crypto.randomUUID(), title: "New Project", period: new Date().getFullYear().toString(), summary: "", tags: [], image: "", link: "" } ] }))} icon={<Plus />} />
        </div>
        <div className="space-y-3.5">
          {data.projects.map((p, idx) => (
            <div key={p.id} className="rounded border border-neutral-800 p-2.5">
              <div className="mb-1.5 grid gap-2 md:grid-cols-4">
                <LabeledInput label="Title" value={p.title} onChange={(v) => patchProject(idx, { title: v })} />
                <LabeledInput label="Period" value={p.period} onChange={(v) => patchProject(idx, { period: v })} />
                <LabeledInput label="Link" value={p.link || ""} onChange={(v) => patchProject(idx, { link: v })} />
                <LabeledInput label="Image URL" value={p.image || ""} onChange={(v) => patchProject(idx, { image: v })} />
              </div>
              {p.image ? (
                <div className="relative mt-2 h-24 w-full overflow-hidden rounded border border-neutral-800">
                  <Image src={p.image} alt="" fill className="object-contain" />
                </div>
              ) : null}
              <LabeledTextarea label="Summary" value={p.summary} onChange={(v) => patchProject(idx, { summary: v })} />
              <LabeledInput label="Tags (comma separated)" value={p.tags.join(", ")} onChange={(v) => patchProject(idx, { tags: v.split(",").map((t) => t.trim()).filter(Boolean) })} />
              <div className="mt-1.5">
                <IconButton title="Remove project" variant="danger" onClick={() => removeProject(idx)} icon={<Trash2 />} />
              </div>
            </div>
          ))}
        </div>
          </>
        )}
      </section>

      {/* Skills */}
      <section id="skills" className={sectionClass("skills", "border-l-pink-500/60")}>
        <div className={headerClass("skills", "bg-pink-500/5")}>
          <h2 className={`text-base font-semibold tracking-tight text-left ${titleClass("skills")}`}>Skills</h2>
          <button aria-label={isCollapsed("skills") ? "Expand" : "Collapse"} onClick={() => toggleCollapsed("skills")} className="inline-flex h-7 w-7 items-center justify-center rounded hover:bg-neutral-800/60 text-gray-300">
            {isCollapsed("skills") ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
        {!isCollapsed("skills") && (
          <>
        <div className="mb-3 flex items-center justify-end">
          <IconButton title="Add skill" onClick={()=> setData((d)=> ({ ...d, skills: [ ...(d.skills||[]), { number: "01", title: "", text: "" } ] }))} icon={<Plus />} />
        </div>
        <div className="space-y-4">
          {(data.skills||[]).map((s, idx)=> (
            <div key={idx} className="rounded border border-neutral-800 p-2.5">
              <div className="grid gap-2 sm:grid-cols-3">
                <LabeledInput label="Number" value={s.number} onChange={(v)=> patchSkill(idx,{ number:v })} />
                <LabeledInput label="Title" value={s.title} onChange={(v)=> patchSkill(idx,{ title:v })} />
                <LabeledInput label="Text" value={s.text} onChange={(v)=> patchSkill(idx,{ text:v })} />
              </div>
              <div className="mt-1 flex justify-end"><IconButton title="Remove" variant="danger" onClick={()=> removeSkill(idx)} icon={<Trash2 />} /></div>
            </div>
          ))}
        </div>
          </>
        )}
      </section>

      {/* Education */}
      <section id="education" className={sectionClass("education", "border-l-pink-500/60")}>
        <div className={headerClass("education", "bg-pink-500/5")}>
          <h2 className={`text-base font-semibold tracking-tight text-left ${titleClass("education")}`}>Education</h2>
          <button aria-label={isCollapsed("education") ? "Expand" : "Collapse"} onClick={() => toggleCollapsed("education")} className="inline-flex h-7 w-7 items-center justify-center rounded hover:bg-neutral-800/60 text-gray-300">
            {isCollapsed("education") ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
        {!isCollapsed("education") && (
          <>
        <div className="mb-3 flex items-center justify-end">
          <IconButton title="Add education" onClick={()=> setData((d)=> ({ ...d, education: [ ...(d.education||[]), { period: "", title: "", institution: "", location: "", skills: [] } ] }))} icon={<Plus />} />
        </div>
        <div className="space-y-4">
          {(data.education||[]).map((ed, idx)=> (
            <div key={idx} className="rounded border border-neutral-800 p-2.5">
              <div className="grid gap-2 md:grid-cols-4">
                <LabeledInput label="Period" value={ed.period} onChange={(v)=> patchEdu(idx,{ period:v })} />
                <LabeledInput label="Title" value={ed.title} onChange={(v)=> patchEdu(idx,{ title:v })} />
                <LabeledInput label="Institution" value={ed.institution} onChange={(v)=> patchEdu(idx,{ institution:v })} />
                <LabeledInput label="Location" value={ed.location || ""} onChange={(v)=> patchEdu(idx,{ location:v })} />
              </div>
              <LabeledInput label="Skills (comma separated)" value={(ed.skills||[]).join(", ")} onChange={(v)=> patchEdu(idx,{ skills: v.split(',').map(t=>t.trim()).filter(Boolean) })} />
              <div className="mt-1 flex justify-end"><IconButton title="Remove" variant="danger" onClick={()=> removeEdu(idx)} icon={<Trash2 />} /></div>
            </div>
          ))}
        </div>
          </>
        )}
      </section>
  </div>
  {/* Removed bottom save button per instruction */}
  </div>
    </>
  );
}

function SectionSidebar({ active, onSelect }: { active: string; onSelect: (id: string) => void }) {
  const sections: Array<{ id: string; label: string }> = [
    { id: "hero", label: "Hero" },
    { id: "embed", label: "Embed" },
    { id: "about", label: "About" },
    { id: "stats", label: "Stats" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];
  return (
    <nav className="sticky top-4 h-max space-y-1 pr-1 text-[12px]">
      {sections.map(s => (
        <button
          key={s.id}
          onClick={() => onSelect(s.id)}
            className={
              "block w-full rounded px-2 py-1 text-left transition " +
              (active === s.id
                ? "bg-cyan-600/20 text-cyan-300 ring-1 ring-cyan-600/40"
                : "text-gray-400 hover:bg-neutral-800 hover:text-gray-200")
            }
        >{s.label}</button>
      ))}
    </nav>
  );
}

function EditorSectionNav({ active, onSelect, right }: { active: string; onSelect: (id: string) => void; right?: React.ReactNode }) {
  const sections: Array<{ id: string; label: string }> = [
    { id: "hero", label: "Hero" },
    { id: "embed", label: "Embed" },
    { id: "about", label: "About" },
    { id: "stats", label: "Stats" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];
  return (
  <div className="sticky top-0 z-30 mb-4 overflow-x-auto border-b border-neutral-800 bg-neutral-900/80 backdrop-blur supports-[backdrop-filter]:bg-neutral-900/60">
      <div className="flex min-w-max items-center gap-1 px-2 py-2 text-[11px]">
        {sections.map((s) => {
          const isActive = s.id === active;
          return (
            <button
              key={s.id}
              onClick={() => onSelect(s.id)}
              className={
        "relative rounded-md px-3 py-1.5 font-medium transition-colors " +
                (isActive
                  ? "bg-gradient-to-r from-cyan-600 to-cyan-500 text-white shadow ring-1 ring-cyan-400/60"
                  : "text-gray-400 hover:text-cyan-300 hover:bg-neutral-800/60")
              }
            >
              {s.label}
              {isActive && (
                <span className="absolute inset-x-2 -bottom-[3px] h-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-cyan-600" />
              )}
            </button>
          );
        })}
        <div className="ml-auto flex items-center gap-2 pl-2">{right}</div>
      </div>
    </div>
  );
}

function LabeledInput({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="flex flex-col gap-0.5">
      <span className="text-[11px] font-medium text-gray-400">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="rounded bg-neutral-800 px-2.5 py-1.5 text-[13px] outline-none ring-1 ring-neutral-700 focus:ring-cyan-500"
      />
    </label>
  );
}

function LabeledTextarea({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="mt-2 flex flex-col gap-0.5">
      <span className="text-[11px] font-medium text-gray-400">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="rounded bg-neutral-800 px-2.5 py-1.5 text-[13px] outline-none ring-1 ring-neutral-700 focus:ring-cyan-500"
      />
    </label>
  );
}
