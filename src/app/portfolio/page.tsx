import React from "react";
import BrandSectionHeader from "@/components/ui/brand-section-header";
import { MouseGlow } from "@/components/ui/mouse-glow";
import { Typewriter } from "@/components/ui/typewriter";
import { Reveal } from "@/components/ui/reveal";
import { ParallaxLayer } from "@/components/ui/parallax-layer";
import Image from "next/image";
import { projects } from "@/data/portfolio";
import { experiences } from "@/data/portfolio";
import ContactForm from "@/components/ui/contact-form";
import { Playfair_Display } from "next/font/google";

export const metadata = {
  title: "Ahmad Yousuf | AY Spectrum",
  description:
    "Product Manager with a decade of experience across multiple industries—focused on discovery, strategy, and delivering outcomes.",
};

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "700"], display: "swap" });

export default function AhmadYousufPage() {
  return (
    <div className="pb-10">
      {/* Hero */}
      <MouseGlow size={220} intensity={0.45} />
      <section className="relative container mx-auto px-4 pt-10 sm:pt-12 overflow-hidden">
        {/* Subtle gradient parallax behind the hero */}
        <ParallaxLayer factor={-0.06} className="absolute -inset-x-10 -top-24 h-64">
          <div className="h-full w-full bg-[radial-gradient(60%_60%_at_50%_50%,rgba(0,180,255,0.18),rgba(0,0,0,0))] blur-2xl" />
        </ParallaxLayer>
  <div className="relative max-w-3xl">
          <Reveal>
            <div className="text-[11px] uppercase tracking-wider text-sky-300/80">IN PRODUCT MANAGEMENT</div>
          </Reveal>
          <Reveal delayMs={80}>
            <h1 className={`${playfair.className} mt-2 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight`}>
              <span className="inline-block text-[0.8em]">
              <Typewriter
                text={[
                  "Building Products with Purpose",
                  "From Discovery to Outcomes",
                  "Strategy × Execution × People",
                ]}
                speedMs={32}
                startDelayMs={250}
                loop
                className="bg-spectrum-gradient bg-clip-text text-transparent"
                caretGradientClassName="bg-spectrum-gradient"
                caretMode="bar"
                caretWidthPx={2}
                gapPx={6}
              />
              </span>
            </h1>
          </Reveal>
          <Reveal delayMs={160}>
            <p className="mt-3 text-gray-300 leading-relaxed">
              With a decade of experience across six organizations and five industries, I focus on Agile Product
              Management, product discovery, and turning opportunities into strategic outcomes. I care about creating
              shared value through intuitive, efficient solutions—empowering teams and driving continuous improvement.
            </p>
          </Reveal>
          <Reveal delayMs={220}>
            {/* Quick links */}
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-cyan-300/90">
              <a className="hover:text-cyan-200 transition-colors" href="#about">About</a>
              <a className="hover:text-cyan-200 transition-colors" href="#education">Education</a>
              <a className="hover:text-cyan-200 transition-colors" href="#projects">Projects</a>
              <a className="hover:text-cyan-200 transition-colors" href="#experience">Experience</a>
              <a className="hover:text-cyan-200 transition-colors" href="#skills">Skills</a>
              <a className="hover:text-cyan-200 transition-colors" href="#contact">Contact</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section id="about" className="container mx-auto px-4 mt-10 sm:mt-14">
        <Reveal>
          <BrandSectionHeader
            eyebrow="About Me"
            title="Purpose, Discovery, and Outcomes"
            subtitle="I thrive on process optimization and team empowerment—bringing clarity to complex problems and aligning teams on outcomes that matter."
          />
        </Reveal>
      </section>

      {/* Education */}
      <section id="education" className="container mx-auto px-4 mt-10 sm:mt-14">
        <Reveal>
          <BrandSectionHeader eyebrow="Education & Foundation" title="Academic Journey" />
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Reveal>
            <div className="rounded-lg border border-gray-800/60 bg-[#0f0f0f] p-4">
            <div className="text-xs text-gray-400">2022 — Present • Toronto, Canada</div>
            <div className="mt-1 font-semibold">Business Information Technology</div>
            <div className="text-sm text-gray-300">Seneca College — Ontario Graduate Certificate</div>
            <div className="mt-1 text-[12px] text-gray-400">Business IT · Process Management</div>
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <div className="rounded-lg border border-gray-800/60 bg-[#0f0f0f] p-4">
            <div className="text-xs text-gray-400">2012 — 2016 • Hatfield, UK</div>
            <div className="mt-1 font-semibold">BSc Business & Information Systems</div>
            <div className="text-sm text-gray-300">University of Hertfordshire</div>
            <div className="mt-1 text-[12px] text-gray-400">Business Analysis · Systems Design · MIS</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="container mx-auto px-4 mt-10 sm:mt-14">
        <Reveal>
          <BrandSectionHeader eyebrow="Impact Through Strategy" title="Selected Projects" />
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {projects.map((p, idx) => (
            <Reveal key={p.id} delayMs={idx * 80}>
              <article className="rounded-lg border border-gray-800/60 bg-[#0f0f0f] p-4">
                <div className="relative mb-3 aspect-[16/9] w-full overflow-hidden rounded-md border border-gray-800/60">
                  <Image src={p.image} alt={p.title} fill className="object-cover" />
                </div>
                <div className="text-xs text-gray-400">{p.period}</div>
                <h3 className="mt-1 font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-gray-300">{p.summary}</p>
                <div className="mt-2 text-[12px] text-gray-400">{p.tags.join(" · ")}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="container mx-auto px-4 mt-10 sm:mt-14">
        <Reveal>
          <BrandSectionHeader eyebrow="Professional Journey" title="Experience" />
        </Reveal>
        <div className="mt-6 space-y-4">
          {experiences.map((e, idx) => (
            <Reveal key={e.id} delayMs={idx * 80}>
              <div className="rounded-lg border border-gray-800/60 bg-[#0f0f0f] p-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div>
                    <div className="text-xs text-gray-400">{e.period}</div>
                    <div className="font-semibold">{e.role} · {e.company}{e.location ? ` · ${e.location}` : ""}</div>
                  </div>
                </div>
                <ul className="mt-2 list-disc list-inside text-sm text-gray-300 space-y-1">
                  {e.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="container mx-auto px-4 mt-10 sm:mt-14">
        <Reveal>
          <BrandSectionHeader eyebrow="Expertise" title="Core Competencies" />
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Reveal>
            <div className="rounded-lg border border-gray-800/60 bg-[#0f0f0f] p-4">
            <h3 className="font-semibold">Agile Product Management</h3>
            <p className="mt-1 text-sm text-gray-300">Discovery to launch—Opportunity Trees, Lean Canvas, iterative delivery.</p>
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <div className="rounded-lg border border-gray-800/60 bg-[#0f0f0f] p-4">
            <h3 className="font-semibold">Strategic Business Analysis</h3>
            <p className="mt-1 text-sm text-gray-300">Requirements engineering, process modelling, stakeholder alignment.</p>
            </div>
          </Reveal>
          <Reveal delayMs={120}>
            <div className="rounded-lg border border-gray-800/60 bg-[#0f0f0f] p-4">
            <h3 className="font-semibold">Leadership & Team Empowerment</h3>
            <p className="mt-1 text-sm text-gray-300">Vision, empathy, coaching—strategies that create shared value.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container mx-auto px-4 mt-10 sm:mt-14">
        <Reveal>
          <BrandSectionHeader eyebrow="Get in touch" title="Let's build something amazing" />
        </Reveal>
        <Reveal delayMs={80}>
          <div className="mt-4 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <a
                href="mailto:aymspectrum@outlook.com"
                className="rounded-md border border-cyan-600/40 bg-cyan-950/20 px-3 py-1.5 text-cyan-300 hover:bg-cyan-900/30 transition-colors"
              >
                Email
              </a>
              <a
                href="https://linkedin.com/in/ayousuf"
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-gray-700 bg-[#141414] px-3 py-1.5 text-gray-200 hover:bg-[#191919] transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <ContactForm />
          </div>
        </Reveal>
      </section>

      {/* Page quick links at bottom */}
      <section className="container mx-auto px-4 mt-12">
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-gray-400">
          <a className="hover:text-cyan-300 transition-colors" href="#about">About</a>
          <a className="hover:text-cyan-300 transition-colors" href="#education">Education</a>
          <a className="hover:text-cyan-300 transition-colors" href="#projects">Projects</a>
          <a className="hover:text-cyan-300 transition-colors" href="#experience">Experience</a>
          <a className="hover:text-cyan-300 transition-colors" href="#skills">Skills</a>
          <a className="hover:text-cyan-300 transition-colors" href="#contact">Contact</a>
        </div>
      </section>
    </div>
  );
}
