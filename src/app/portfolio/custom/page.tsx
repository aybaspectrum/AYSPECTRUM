import React from "react";
import fs from "fs";
import path from "path";

export const metadata = {
  title: "Custom Portfolio | AY Spectrum",
  description: "Custom embedded portfolio view",
};

// Always re-render on each request so edits to portfolio.json appear without a rebuild
export const dynamic = "force-dynamic"; // Next.js 13+/15 dynamic rendering
export const revalidate = 0; // ensure no ISR caching

// The KAZ (Qazi Wahid) template is a simple full-height iframe with a helper note.
// We replicate that exactly here for the custom portfolio.

async function getData() {
  try {
    const file = path.join(process.cwd(), "src", "data", "portfolio.json");
    const raw = await fs.promises.readFile(file, "utf-8");
    return JSON.parse(raw);
  } catch (e) {
    return {} as any;
  }
}

async function getMeta() {
  try {
    const file = path.join(process.cwd(), "src", "data", "portfolio.json");
    const stat = await fs.promises.stat(file);
    return { mtimeIso: new Date(stat.mtimeMs).toISOString(), size: stat.size };
  } catch {
    return null;
  }
}

export default async function CustomPortfolioPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const data: any = await getData();
  const meta = await getMeta();
  const embed = data?.embed || {};
  const enabled = embed.enabled !== false; // default true
  const url = embed.url || "/api/portfolio/html";
  const helperText = embed.helperText || "If the embedded page doesn't load,";
  const helperLinkLabel = embed.helperLinkLabel || "open it in a new tab";
  const helperHref = embed.helperHref || url;

  const sp = (searchParams ? await searchParams : {}) as Record<string, string | string[] | undefined>;
  const viewParam = (sp?.view as string) || "";
  const mode: "embed" | "native" = viewParam === "native" ? "native" : "embed";

  function linkFor(view: "embed" | "native") {
    const base = "/portfolio/custom";
    return view === "embed" ? `${base}?view=embed` : `${base}?view=native`;
  }

  const toolbar = (
    <div className="sticky top-[90px] z-10 border-b border-neutral-800/60 bg-[#0D0D0D]/90 backdrop-blur">
      <div className="mx-auto max-w-5xl px-3 py-2 flex items-center justify-between">
        <div className="text-[11px] text-gray-400">
          Custom Portfolio
          {data?.site?.brand ? <span className="ml-2 text-gray-500">• {String(data.site.brand)}</span> : null}
          {meta?.mtimeIso ? <span className="ml-2 text-gray-500">• updated {meta.mtimeIso}</span> : null}
        </div>
        <div className="flex items-center gap-1.5 text-[11px]">
          <a href={linkFor("embed")} className={"rounded px-2 py-1 transition " + (mode === "embed" ? "bg-cyan-600/20 text-cyan-300 ring-1 ring-cyan-600/40" : "text-gray-400 hover:text-gray-200 hover:bg-neutral-800/60")}>Embedded</a>
          <a href={linkFor("native")} className={"rounded px-2 py-1 transition " + (mode === "native" ? "bg-cyan-600/20 text-cyan-300 ring-1 ring-cyan-600/40" : "text-gray-400 hover:text-gray-200 hover:bg-neutral-800/60")}>Native</a>
        </div>
      </div>
    </div>
  );

  if (mode === "embed" && enabled) {
    return (
      <div className="w-full" style={{ height: "calc(100vh - 90px - 36px)" }}>
        {toolbar}
        <div className="h-full w-full bg-black/60">
          <div className="px-3 py-2 text-[11px] text-gray-400">
            {helperText}
            <a href={helperHref} target="_blank" rel="noreferrer" className="ml-1 text-cyan-400 hover:underline">
              {helperLinkLabel}
            </a>
            .
          </div>
          <iframe src={url} title="Custom Portfolio" className="h-[calc(100%-32px)] w-full" style={{ border: "0" }} loading="lazy" />
        </div>
      </div>
    );
  }

  // Native render of saved data
  const hero = data?.hero || {};
  const about = data?.about || {};
  const stats = Array.isArray(data?.stats) ? data.stats : [];
  const education = Array.isArray(data?.education) ? data.education : [];
  const skills = Array.isArray(data?.skills) ? data.skills : [];
  const projects = Array.isArray(data?.projects) ? data.projects : [];
  const experiences = Array.isArray(data?.experiences) ? data.experiences : [];
  const contact = data?.contact || {};
  const social = data?.social || {};

  return (
    <div className="pb-10">
      {toolbar}
      <section className="container mx-auto px-4 pt-6">
        {hero?.eyebrow ? <div className="text-[11px] uppercase tracking-wider text-sky-300/80">{hero.eyebrow}</div> : null}
        {Array.isArray(hero?.phrases) && hero.phrases.length > 0 ? (
          <h1 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            {hero.phrases[0]}
          </h1>
        ) : null}
        {hero?.subline ? <p className="mt-2 text-gray-300">{hero.subline}</p> : null}
        {Array.isArray(hero?.ctas) && hero.ctas.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2 text-[12px]">
            {hero.ctas.map((c: any, i: number) => (
              <a key={i} href={c?.href || "#"} className={"rounded-md px-3 py-1.5 transition " + (c?.primary ? "bg-cyan-600 text-white hover:bg-cyan-500" : "border border-gray-700 text-gray-200 hover:bg-[#1a1a1a]")}>{c?.label || "CTA"}</a>
            ))}
          </div>
        ) : null}
      </section>

      {about?.title || (Array.isArray(about?.paragraphs) && about.paragraphs.length) ? (
        <section className="container mx-auto px-4 mt-8">
          {about?.title ? <h2 className="text-xl font-semibold">{about.title}</h2> : null}
          <div className="mt-3 space-y-3 text-sm text-gray-300">
            {(about?.paragraphs || []).map((p: string, i: number) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      ) : null}

      {stats.length ? (
        <section className="container mx-auto px-4 mt-8">
          <h2 className="text-xl font-semibold">Stats</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {stats.map((s: any, i: number) => (
              <div key={i} className="rounded-md border border-neutral-800 bg-[#0f0f0f] p-3">
                <div className="text-sm text-gray-300">{s?.label}</div>
                <div className="text-2xl font-bold text-cyan-300">{typeof s?.percent === "number" ? `${s.percent}%` : s?.percent}</div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {education.length ? (
        <section className="container mx-auto px-4 mt-8">
          <h2 className="text-xl font-semibold">Education</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {education.map((ed: any, i: number) => (
              <div key={i} className="rounded-md border border-neutral-800 bg-[#0f0f0f] p-3 text-sm">
                <div className="text-xs text-gray-400">{ed?.period}{ed?.location ? ` • ${ed.location}` : ""}</div>
                <div className="mt-1 font-semibold">{ed?.title}</div>
                <div className="text-gray-300">{ed?.institution}</div>
                {Array.isArray(ed?.skills) && ed.skills.length ? (
                  <div className="mt-1 text-[12px] text-gray-400">{ed.skills.join(" · ")}</div>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {skills.length ? (
        <section className="container mx-auto px-4 mt-8">
          <h2 className="text-xl font-semibold">Skills</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {skills.map((s: any, i: number) => (
              <div key={i} className="rounded-md border border-neutral-800 bg-[#0f0f0f] p-3">
                <div className="text-xs text-gray-400">{s?.number}</div>
                <div className="font-semibold">{s?.title}</div>
                <div className="mt-1 text-sm text-gray-300">{s?.text}</div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {projects.length ? (
        <section className="container mx-auto px-4 mt-8">
          <h2 className="text-xl font-semibold">Projects</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {projects.map((p: any) => (
              <article key={p?.id || p?.title} className="rounded-md border border-neutral-800 bg-[#0f0f0f] p-3">
                {p?.image ? (
                  <div className="relative mb-2 aspect-[16/9] w-full overflow-hidden rounded border border-neutral-800">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p?.title || ""} className="h-full w-full object-cover" />
                  </div>
                ) : null}
                <div className="text-xs text-gray-400">{p?.period}</div>
                <h3 className="mt-1 font-semibold">{p?.title}</h3>
                <p className="mt-1 text-sm text-gray-300">{p?.summary}</p>
                {Array.isArray(p?.tags) && p.tags.length ? (
                  <div className="mt-1 text-[12px] text-gray-400">{p.tags.join(" · ")}</div>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {experiences.length ? (
        <section className="container mx-auto px-4 mt-8">
          <h2 className="text-xl font-semibold">Experience</h2>
          <div className="mt-3 space-y-3">
            {experiences.map((e: any, i: number) => (
              <div key={i} className="rounded-md border border-neutral-800 bg-[#0f0f0f] p-3">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="text-xs text-gray-400">{e?.period}</div>
                    <div className="font-semibold">{[e?.role, e?.company, e?.location].filter(Boolean).join(" · ")}</div>
                  </div>
                </div>
                {Array.isArray(e?.bullets) && e.bullets.length ? (
                  <ul className="mt-2 list-disc list-inside text-sm text-gray-300 space-y-1">
                    {e.bullets.map((b: string, bi: number) => (
                      <li key={bi}>{b}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {contact?.email || contact?.description || contact?.calendly || social?.linkedin || social?.github ? (
        <section className="container mx-auto px-4 mt-8">
          <h2 className="text-xl font-semibold">Contact</h2>
          {contact?.description ? <p className="mt-2 text-sm text-gray-300">{contact.description}</p> : null}
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
            {contact?.email ? (
              <a href={`mailto:${contact.email}`} className="rounded-md border border-cyan-600/40 bg-cyan-950/20 px-3 py-1.5 text-cyan-300 hover:bg-cyan-900/30 transition-colors">Email</a>
            ) : null}
            {social?.linkedin ? (
              <a href={social.linkedin} target="_blank" rel="noreferrer" className="rounded-md border border-gray-700 bg-[#141414] px-3 py-1.5 text-gray-200 hover:bg-[#191919] transition-colors">LinkedIn</a>
            ) : null}
            {social?.github ? (
              <a href={social.github} target="_blank" rel="noreferrer" className="rounded-md border border-gray-700 bg-[#141414] px-3 py-1.5 text-gray-200 hover:bg-[#191919] transition-colors">GitHub</a>
            ) : null}
            {contact?.calendly ? (
              <a href={contact.calendly} target="_blank" rel="noreferrer" className="rounded-md border border-gray-700 bg-[#141414] px-3 py-1.5 text-gray-200 hover:bg-[#191919] transition-colors">Calendly</a>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
}
