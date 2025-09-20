"use client";
import { useEffect, useState } from "react";
import { ClientSettingsTrigger } from "@/components/instafolio/ClientSettingsTrigger";
import type { PortfolioData } from "@/types/portfolio";

export const dynamic = "force-dynamic";

export default function VersionN1Page() {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/portfolio", { 
        cache: "no-store",
        headers: { "Cache-Control": "no-cache" }
      });
      const portfolioData = await response.json();
      setData(portfolioData);
    } catch (error) {
      console.error("Failed to fetch portfolio data:", error);
      setData({} as PortfolioData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Listen for portfolio updates and refresh the data
  useEffect(() => {
    const handlePortfolioUpdate = () => {
      fetchData();
    };
    
    window.addEventListener('portfolio-updated', handlePortfolioUpdate);
    return () => window.removeEventListener('portfolio-updated', handlePortfolioUpdate);
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="text-sm text-gray-300">Loading portfolio data...</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="text-sm text-red-300">Failed to load portfolio data</div>
      </div>
    );
  }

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
    <div className="space-y-10">
      <ClientSettingsTrigger />
      
      {/* Manual refresh button for debugging */}
      <div className="flex justify-end">
        <button 
          onClick={fetchData}
          className="rounded-md border border-neutral-800 bg-[#121212] px-3 py-1.5 text-xs text-gray-300 hover:bg-[#171717]"
        >
          Refresh Data
        </button>
      </div>

      <section>
        {hero?.eyebrow ? (
          <div className="text-[11px] uppercase tracking-wider text-sky-300/80">{hero.eyebrow}</div>
        ) : null}
        {Array.isArray(hero?.phrases) && hero.phrases.length > 0 ? (
          <h1 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            {hero.phrases[0]}
          </h1>
        ) : null}
        {hero?.subline ? <p className="mt-2 text-gray-300">{hero.subline}</p> : null}
        {Array.isArray(hero?.ctas) && hero.ctas.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2 text-[12px]">
            {hero.ctas.map((c: any, i: number) => (
              <a
                key={i}
                href={c?.href || "#"}
                className={
                  "rounded-md px-3 py-1.5 transition " +
                  (c?.primary
                    ? "bg-cyan-600 text-white hover:bg-cyan-500"
                    : "border border-gray-700 text-gray-200 hover:bg-[#1a1a1a]")
                }
              >
                {c?.label || "CTA"}
              </a>
            ))}
          </div>
        ) : null}
        <div className="mt-4 text-sm text-gray-400">
          <a href="/api/portfolio/html" target="_blank" className="text-cyan-300 hover:underline">
            Open embedded view
          </a>
        </div>
      </section>

      {about?.title || (Array.isArray(about?.paragraphs) && about.paragraphs.length) ? (
        <section>
          {about?.title ? <h2 className="text-xl font-semibold">{about.title}</h2> : null}
          <div className="mt-3 space-y-3 text-sm text-gray-300">
            {(about?.paragraphs || []).map((p: string, i: number) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      ) : null}

      {stats.length ? (
        <section>
          <h2 className="text-xl font-semibold">Stats</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {stats.map((s: any, i: number) => (
              <div key={i} className="rounded-md border border-neutral-800 bg-[#0f0f0f] p-3">
                <div className="text-sm text-gray-300">{s?.label}</div>
                <div className="text-2xl font-bold text-cyan-300">
                  {typeof s?.percent === "number" ? `${s.percent}%` : s?.percent}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {education.length ? (
        <section>
          <h2 className="text-xl font-semibold">Education</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {education.map((ed: any, i: number) => (
              <div key={i} className="rounded-md border border-neutral-800 bg-[#0f0f0f] p-3">
                <div className="text-sm text-gray-400">{ed?.period}</div>
                <h3 className="font-semibold">{ed?.title}</h3>
                <div className="text-sm text-gray-300">{ed?.institution}</div>
                {ed?.location && <div className="text-xs text-gray-400">{ed.location}</div>}
                {Array.isArray(ed?.skills) && ed.skills.length ? (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {ed.skills.map((skill: string, si: number) => (
                      <span key={si} className="rounded bg-cyan-900/30 px-2 py-0.5 text-xs text-cyan-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {skills.length ? (
        <section>
          <h2 className="text-xl font-semibold">Skills</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s: any, i: number) => (
              <div key={i} className="rounded-md border border-neutral-800 bg-[#0f0f0f] p-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-cyan-300">{s?.number}</span>
                  <h3 className="font-semibold">{s?.title}</h3>
                </div>
                <p className="mt-1 text-sm text-gray-300">{s?.text}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {projects.length ? (
        <section>
          <h2 className="text-xl font-semibold">Projects</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {projects.map((p: any, i: number) => (
              <div key={p.id || i} className="rounded-md border border-neutral-800 bg-[#0f0f0f] p-4">
                {p?.image && (
                  <div className="mb-3 h-32 w-full overflow-hidden rounded bg-neutral-800">
                    <img src={p.image} alt={p?.title || ""} className="h-full w-full object-contain" />
                  </div>
                )}
                <div className="text-xs text-gray-400">{p?.period}</div>
                <h3 className="font-semibold">
                  {p?.link ? (
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline">
                      {p?.title}
                    </a>
                  ) : (
                    p?.title
                  )}
                </h3>
                <p className="mt-2 text-sm text-gray-300">{p?.summary}</p>
                {Array.isArray(p?.tags) && p.tags.length ? (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {p.tags.map((tag: string, ti: number) => (
                      <span key={ti} className="rounded bg-purple-900/30 px-2 py-0.5 text-xs text-purple-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {experiences.length ? (
        <section>
          <h2 className="text-xl font-semibold">Experience</h2>
          <div className="mt-3 space-y-4">
            {experiences.map((e: any, i: number) => (
              <div key={i} className="rounded-md border border-neutral-800 bg-[#0f0f0f] p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{e?.role}</h3>
                    <div className="text-cyan-300">{e?.company}</div>
                    {e?.location && <div className="text-xs text-gray-400">{e.location}</div>}
                  </div>
                  <div className="text-xs text-gray-400">{e?.period}</div>
                </div>
                {Array.isArray(e?.bullets) && e.bullets.length ? (
                  <ul className="mt-3 space-y-1 text-sm text-gray-300">
                    {e.bullets.map((bullet: string, bi: number) => (
                      <li key={bi} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-cyan-400" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {contact?.email || contact?.description || contact?.calendly || social?.linkedin || social?.github ? (
        <section>
          <h2 className="text-xl font-semibold">Contact</h2>
          <div className="mt-3 space-y-2 text-sm">
            {contact?.description && <p className="text-gray-300">{contact.description}</p>}
            <div className="flex flex-wrap gap-4">
              {contact?.email && (
                <a href={`mailto:${contact.email}`} className="text-cyan-300 hover:underline">
                  {contact.email}
                </a>
              )}
              {contact?.calendly && (
                <a href={contact.calendly} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline">
                  Schedule a meeting
                </a>
              )}
              {social?.linkedin && (
                <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline">
                  LinkedIn
                </a>
              )}
              {social?.github && (
                <a href={social.github} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline">
                  GitHub
                </a>
              )}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
