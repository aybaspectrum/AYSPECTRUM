import { NextResponse } from "next/server";
import { getPortfolioData } from "@/lib/portfolio-db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    // Parse URL to get any cache-busting parameters
    const url = new URL(request.url);
    const timestamp = url.searchParams.get('_t') || Date.now().toString();
    
    const data: any = await getPortfolioData();

    // Extract data with safe defaults
    const site = data?.site || {};
    const embed = data?.embed || {};
    const hero = data?.hero || {};
    const about = data?.about || {};
    const stats: any[] = Array.isArray(data?.stats) ? data.stats : [];
    const education: any[] = Array.isArray(data?.education) ? data.education : [];
    const skills: any[] = Array.isArray(data?.skills) ? data.skills : [];
    const projects: any[] = Array.isArray(data?.projects) ? data.projects : [];
    const experiences: any[] = Array.isArray(data?.experiences) ? data.experiences : [];
    const contact = data?.contact || {};
    const social = data?.social || {};

    const displayName = embed?.profileName || site?.title || site?.brand || "Portfolio";
    const brandText = (site?.brand || displayName || "").toString();
    const brandDot = brandText ? `${brandText}.` : "";
    const tagline = site?.tagline || hero?.subline || "";
  const phrases: string[] = Array.isArray(hero?.phrases) ? hero.phrases : [];
  const typeScalePct: number = Number.isFinite(Number(hero?.typeScalePct)) ? Number(hero.typeScalePct) : 100;
  const sublineScalePct: number = Number.isFinite(Number(hero?.sublineScalePct)) ? Number(hero.sublineScalePct) : 100;
    const phraseJson = JSON.stringify(phrases.map((p) => String(p)));

    const metaTitle = escapeHtml(displayName);
    const metaDescription = escapeHtml(site?.description || "");

    // Build favicon data URI with initials if possible
    const initials = getInitials(brandText || displayName || "");
    const faviconSvg = `<?xml version="1.0" encoding="UTF-8"?><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%2300ff88'/><stop offset='100%' style='stop-color:%2300ff88'/></linearGradient></defs><rect width='32' height='32' rx='6' fill='%230a0a0a'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial Black' font-size='14' font-weight='900' fill='url(%23g)'>${escapeAttr(initials)}</text></svg>`;
    const faviconHref = `data:image/svg+xml,${encodeURIComponent(faviconSvg)}`;

    // Utility renderers
    const renderStats = () =>
      stats
        .map((s) => {
          const pct = Number(s?.percent ?? 0);
          const lbl = String(s?.label ?? "");
          return `
          <div class="stat reveal">
            <div class="stat-visual">
              <svg class="stat-circle" viewBox="0 0 120 120">
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:var(--accent);stop-opacity:1" />
                    <stop offset="100%" style="stop-color:var(--accent-secondary);stop-opacity:1" />
                  </linearGradient>
                </defs>
                <circle class="stat-circle-bg" cx="60" cy="60" r="54"></circle>
                <circle class="stat-circle-progress" cx="60" cy="60" r="54" style="--percent: ${pct}"></circle>
              </svg>
              <div class="stat-number"><span data-target="${pct}">0</span></div>
            </div>
            <div class="stat-label">${escapeHtml(lbl)}</div>
          </div>`;
        })
        .join("");

    const renderEducation = () =>
      education
        .map((ed) => `
          <div class="edu-card reveal">
            <div class="edu-year">${escapeHtml(ed?.period || "")}</div>
            <h3>${escapeHtml(ed?.title || "")}</h3>
            <div class="edu-institution">
              ${escapeHtml(ed?.institution || "")}
              ${ed?.location ? `
                <span class="edu-location">
                  <svg class="location-icon" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  ${escapeHtml(ed.location)}
                </span>` : ""}
            </div>
            ${Array.isArray(ed?.skills) && ed.skills.length ? `
            <div class="edu-skills">
              ${ed.skills.map((sk: string) => `<span class="edu-skill">${escapeHtml(sk)}</span>`).join("")}
            </div>` : ""}
          </div>
        `)
        .join("");

    const renderProjects = () =>
      projects
        .map((p) => `
          <div class="project-item reveal">
            <div class="project-year">${escapeHtml(p?.period || "")}</div>
            <div class="project-info">
              <h3>${escapeHtml(p?.title || "")}</h3>
              ${p?.summary ? `<p>${escapeHtml(p.summary)}</p>` : ""}
            </div>
            <div class="project-tags">
              ${Array.isArray(p?.tags) ? p.tags.map((t: string) => `<span class="tag">${escapeHtml(t)}</span>`).join("") : ""}
            </div>
          </div>
        `)
        .join("");

    const renderExperience = () =>
      experiences
        .map((e, idx) => {
          const odd = idx % 2 === 0; // first item odd layout (left content)
          const date = escapeHtml(e?.period || "");
          const title = escapeHtml(e?.role || "");
          const company = escapeHtml([e?.company, e?.location].filter(Boolean).join(" · "));
          const bullets = Array.isArray(e?.bullets)
            ? e.bullets.map((b: string) => `<li>${escapeHtml(b)}</li>`).join("")
            : "";
          return `
            <div class="timeline-item reveal">
              ${odd ? "" : "<div class=\"timeline-empty\"></div>"}
              <div class="timeline-content">
                <div class="timeline-date">${date}</div>
                <div class="timeline-title">${title}</div>
                <div class="timeline-company">${company}</div>
                ${bullets ? `<ul class="timeline-achievements">${bullets}</ul>` : ""}
              </div>
              ${odd ? "<div class=\"timeline-empty\"></div>" : ""}
              <div class="timeline-dot"></div>
            </div>
          `;
        })
        .join("");

    const renderSkills = () =>
      skills
        .map((s) => `
          <div class="skill-card reveal">
            <div class="skill-number">${escapeHtml(String(s?.number ?? ""))}</div>
            <h3>${escapeHtml(s?.title || "")}</h3>
            ${s?.text ? `<p>${escapeHtml(s.text)}</p>` : ""}
          </div>
        `)
        .join("");

    const heroCtasHtml = Array.isArray(hero?.ctas) && hero.ctas.length
      ? hero.ctas
          .slice(0, 2)
          .map((c: any, i: number) => `
            <a href="${escapeAttr(c?.href || "#projects")}" class="btn-hero ${c?.primary ? "btn-hero-primary" : ""}">
              <div class="btn-hero-icon">${i === 0 ? "↓" : "→"}</div>
              ${escapeHtml(c?.label || (i === 0 ? "Explore My Work" : "Get in Touch"))}
            </a>`)
          .join("")
      : `
            <a href="#projects" class="btn-hero btn-hero-primary">
              <div class="btn-hero-icon">↓</div>
              Explore My Work
            </a>
            <a href="#contact" class="btn-hero">
              <div class="btn-hero-icon">→</div>
              Get in Touch
            </a>`;

    const contactEmail = String(contact?.email || "");
    const contactDesc = String(contact?.description || "");
    const calendly = String(contact?.calendly || "");
    const linkedin = String(social?.linkedin || "");
    const github = String(social?.github || "");

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${metaTitle}</title>
    <meta name="description" content="${metaDescription}">
    
    <!-- Custom Dynamic Logo -->
    <link rel="icon" type="image/svg+xml" href="${faviconHref}">
    
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&family=Space+Grotesk:wght@700&family=JetBrains+Mono:wght@400;500&display=swap');

        * { margin:0; padding:0; box-sizing:border-box; cursor:none; }
        :root {
            --bg-primary:#0a0a0a; --bg-secondary:#111111; --bg-card:rgba(255,255,255,0.02);
            --text-primary:#ffffff; --text-secondary:#888888; --text-muted:#555555;
            --accent:#00ff88; --accent-secondary:#00ffaa; --accent-glow:rgba(0,255,136,0.1);
            --border:rgba(255,255,255,0.1); --border-light:rgba(255,255,255,0.05);
            --transition:all .3s cubic-bezier(0.4,0,0.2,1); --shadow:0 10px 30px rgba(0,0,0,0.5);
        }
        body.light-mode { --bg-primary:#fff; --bg-secondary:#f8f9fa; --bg-card:rgba(0,0,0,0.02); --text-primary:#0a0a0a; --text-secondary:#666; --text-muted:#999; --accent:#00cc66; --accent-secondary:#00dd77; --accent-glow:rgba(0,204,102,0.1); --border:rgba(0,0,0,0.1); --border-light:rgba(0,0,0,0.05); --shadow:0 10px 30px rgba(0,0,0,0.1); }
        ::selection { background:var(--accent); color:var(--bg-primary); }
        html { scroll-behavior:smooth; overflow-x:hidden; }
        body { font-family:'Inter',-apple-system,sans-serif; background:var(--bg-primary); color:var(--text-primary); line-height:1.6; overflow-x:hidden; position:relative; transition:background .5s ease,color .5s ease; }

        /* Grain overlay */
        body::before { content:''; position:fixed; top:-50%; left:-50%; width:200%; height:200%; opacity:.08; z-index:1; pointer-events:none; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2.5' numOctaves='6' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.8'/%3E%3C/svg%3E"); animation:grain 12s steps(20) infinite; mix-blend-mode:overlay; }
        body::after { content:''; position:fixed; inset:0; background:radial-gradient(ellipse at 20% 0%, var(--accent-glow) 0%, transparent 40%), radial-gradient(ellipse at 80% 100%, rgba(0,255,136,0.03) 0%, transparent 40%), radial-gradient(ellipse at 50% 50%, transparent 0%, rgba(0,255,136,0.02) 100%); z-index:0; pointer-events:none; animation:gradientShift 20s ease-in-out infinite; }
        @keyframes gradientShift { 0%,100%{opacity:.5; transform:scale(1) rotate(0)} 25%{opacity:.7; transform:scale(1.1) rotate(1deg)} 50%{opacity:.4; transform:scale(.95) rotate(-1deg)} 75%{opacity:.6; transform:scale(1.05) rotate(.5deg)} }
        @keyframes grain { 0%,100%{transform:translate(0,0) scale(1)} 10%{transform:translate(-5%,-10%) scale(1.1)} 20%{transform:translate(-15%,5%) scale(.9)} 30%{transform:translate(7%,-25%) scale(1.05)} 40%{transform:translate(-5%,25%) scale(.95)} 50%{transform:translate(-15%,10%) scale(1.1)} 60%{transform:translate(15%,0) scale(.9)} 70%{transform:translate(0,15%) scale(1.05)} 80%{transform:translate(3%,25%) scale(.95)} 90%{transform:translate(-10%,10%) scale(1)} }

        /* Loader */
        .loader-wrapper { position:fixed; inset:0; background:var(--bg-primary); z-index:10000; display:flex; flex-direction:column; justify-content:center; align-items:center; transition:opacity .8s cubic-bezier(.4,0,.2,1), transform .8s cubic-bezier(.4,0,.2,1); }
        .loader-wrapper.fade-out { opacity:0; transform:scale(1.1); pointer-events:none; }
        .loader-logo { position:relative; width:120px; height:120px; display:flex; align-items:center; justify-content:center; }
        .loader-logo::before { content:''; position:absolute; inset:0; border:2px solid var(--accent); border-radius:50%; opacity:.2; animation:logoRing 2s ease-in-out infinite; }
        .loader-logo::after { content:''; position:absolute; width:80%; height:80%; border:1px solid var(--accent); border-radius:50%; opacity:.3; animation:logoRing 2s ease-in-out infinite .2s; }
        .loader-logo-text { font-family:'Space Grotesk',sans-serif; font-size:2.5rem; font-weight:700; letter-spacing:-.05em; background:linear-gradient(135deg, var(--accent), var(--accent-secondary)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; animation:pulse 1.5s ease-in-out infinite; }
        @keyframes logoRing { 0%,100%{transform:scale(1); opacity:.2} 50%{transform:scale(1.2); opacity:0} }

        /* Cursor */
        .cursor { width:20px; height:20px; border:1px solid var(--text-primary); border-radius:50%; position:fixed; pointer-events:none; z-index:9999; transition:all .15s ease; transform:translate(-50%,-50%); mix-blend-mode:difference; opacity:0; animation:cursorFadeIn .5s 1.5s forwards; }
        .cursor-dot { width:4px; height:4px; background:var(--accent); border-radius:50%; position:fixed; pointer-events:none; z-index:9999; transform:translate(-50%,-50%); opacity:0; animation:cursorFadeIn .5s 1.5s forwards; }
        @keyframes cursorFadeIn { to{opacity:1} }
        .cursor.hover { width:40px; height:40px; border-width:2px; border-color:var(--accent); background:var(--accent-glow); }

        /* Nav */
        nav { position:fixed; top:0; width:100%; padding:1.5rem 3rem; z-index:1000; transition:all .3s ease; background:transparent; }
        nav.scrolled { background:rgba(10,10,10,.9); backdrop-filter:blur(10px); }
        body.light-mode nav.scrolled { background:rgba(255,255,255,.9); }
        nav.hidden { transform:translateY(-100%); opacity:0; }
        .nav-container { display:flex; justify-content:space-between; align-items:center; max-width:1600px; margin:0 auto; }
        .nav-left { display:flex; align-items:center; gap:2rem; }
        .logo { position:relative; display:flex; align-items:center; text-decoration:none; transition:var(--transition); }
        .logo-text { font-family:'Space Grotesk',sans-serif; font-size:1.5rem; font-weight:700; letter-spacing:-.02em; color:var(--text-primary); }
        .nav-tagline { font-size:.7rem; color:var(--text-muted); letter-spacing:.2em; text-transform:uppercase; font-weight:500; padding-left:2rem; border-left:1px solid var(--border-light); animation:fadeIn 1s .5s both; }
        .nav-menu { display:flex; gap:2.5rem; list-style:none; align-items:center; }
        .nav-link { color:var(--text-secondary); text-decoration:none; font-size:.85rem; font-weight:500; position:relative; transition:var(--transition); letter-spacing:.01em; text-transform:uppercase; }
        .nav-link:hover { color:var(--text-primary); }
        .nav-link::after { content:''; position:absolute; bottom:-4px; left:0; width:0; height:1px; background:var(--accent); transition:width .3s; }
        .nav-link:hover::after, .nav-link.active::after { width:100%; }
        .theme-switch { position:relative; width:48px; height:24px; background:var(--border-light); border-radius:24px; cursor:pointer; transition:var(--transition); margin-left:2rem; }
        .theme-switch::before { content:''; position:absolute; width:18px; height:18px; border-radius:50%; background:var(--text-primary); top:3px; left:3px; transition:var(--transition); }
        body.light-mode .theme-switch::before { transform:translateX(24px); background:var(--accent); }
        .theme-switch:hover { background:var(--border); }

        /* Hero */
        .hero { min-height:100vh; display:flex; align-items:center; justify-content:center; position:relative; padding:0 3rem; background:radial-gradient(ellipse at top left, var(--accent-glow) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(0,255,136,.05) 0%, transparent 50%); }
        .hero::before { content:''; position:absolute; inset:0; background:linear-gradient(180deg, transparent 0%, var(--bg-primary) 100%); pointer-events:none; }
        .hero-content { width:100%; max-width:1400px; position:relative; z-index:2; }
        .hero-title { font-family:'Space Grotesk',sans-serif; font-size:clamp(3.5rem,10vw,8rem); font-weight:700; line-height:.9; letter-spacing:-.03em; margin-bottom:4rem; text-transform:uppercase; min-height:2.2em; }
        .hero-title-line { display:block; opacity:0; animation:fadeInUp .8s forwards; }
        .hero-title-line:nth-child(2) { animation-delay:.2s; }
  .typewriter-main { display:inline-block; position:relative; background:linear-gradient(135deg, var(--accent), var(--accent-secondary)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; font-size: var(--type-scale, 1em); }
        .typewriter-main::after { content:''; position:absolute; right:-.1em; top:0; height:100%; width:3px; background:var(--accent); animation:blink 1s infinite; }
        .typewriter-main.typing::after { animation:blink .5s infinite; }
        @keyframes blink { 0%,49%{opacity:1} 50%,100%{opacity:0} }
        .hero-cta { display:flex; gap:3rem; align-items:center; opacity:0; animation:fadeInUp 1s 1.5s forwards; }
        .btn-hero { position:relative; padding:0; font-size:.95rem; font-weight:500; text-decoration:none; color:var(--text-primary); text-transform:uppercase; letter-spacing:.1em; transition:var(--transition); display:inline-flex; align-items:center; gap:1rem; }
        .btn-hero::before { content:''; position:absolute; bottom:-8px; left:0; width:100%; height:1px; background:var(--border-light); transition:var(--transition); }
        .btn-hero::after { content:''; position:absolute; bottom:-8px; left:0; width:0; height:1px; background:var(--accent); transition:width .3s ease; }
        .btn-hero:hover::after { width:100%; }
        .btn-hero:hover { color:var(--accent); transform:translateX(5px); }
        .btn-hero-icon { width:40px; height:40px; border:1px solid var(--border-light); display:flex; align-items:center; justify-content:center; transition:var(--transition); }
        .btn-hero:hover .btn-hero-icon { border-color:var(--accent); transform:rotate(90deg); background:var(--accent-glow); }
        .btn-hero-primary { color:var(--accent); }
        .btn-hero-primary .btn-hero-icon { border-color:var(--accent); background:var(--accent-glow); }

        /* Sections */
        section { padding:8rem 3rem; position:relative; z-index:2; }
        .section-container { max-width:1400px; margin:0 auto; }
        .section-header { margin-bottom:5rem; }
        .section-label { font-size:.8rem; color:var(--text-secondary); font-weight:600; letter-spacing:.3em; text-transform:uppercase; margin-bottom:1.5rem; }
        .section-title { font-family:'Space Grotesk',sans-serif; font-size:clamp(3rem,6vw,5rem); font-weight:700; line-height:.9; letter-spacing:-.03em; text-transform:uppercase; }

        /* About */
        .about-grid { display:grid; grid-template-columns:1fr 2fr; gap:6rem; align-items:start; }
        .about-title { font-family:'Space Grotesk',sans-serif; font-size:clamp(2rem,4vw,3rem); font-weight:700; line-height:1; margin-bottom:2rem; text-transform:uppercase; }
        .about-text { font-size:1.2rem; line-height:1.8; color:var(--text-secondary); }
        .about-text strong { color:var(--text-primary); font-weight:700; position:relative; background:linear-gradient(to right, var(--accent), var(--accent-secondary)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }

        /* Stats */
        .stats { display:grid; grid-template-columns:repeat(3,1fr); gap:0; margin-top:6rem; padding-top:6rem; border-top:1px solid var(--border-light); }
        .stat { text-align:center; position:relative; padding:2rem; }
        .stat-visual { position:relative; width:120px; height:120px; margin:0 auto 2rem; }
        .stat-circle { width:100%; height:100%; transform:rotate(-90deg); }
        .stat-circle-bg { fill:none; stroke:var(--border-light); stroke-width:2; }
        .stat-circle-progress { fill:none; stroke:url(#gradient); stroke-width:2; stroke-linecap:round; stroke-dasharray:339.292; stroke-dashoffset:339.292; animation:fillCircle 2s ease-out forwards; animation-delay:.5s; }
        @keyframes fillCircle { to { stroke-dashoffset: calc(339.292 - (339.292 * var(--percent) / 100)); } }
        .stat-number { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); font-family:'Space Grotesk',sans-serif; font-size:2rem; font-weight:700; color:var(--text-primary); }
        .stat-number span { display:inline-block; animation:countUp 2s ease-out forwards; }
        .stat-number::after { content:'%'; font-size:1rem; color:var(--text-muted); margin-left:2px; }
        .stat-label { font-size:.75rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:.15em; font-weight:600; }

        /* Education */
        .education-cards { display:grid; grid-template-columns:repeat(auto-fit, minmax(400px, 1fr)); gap:2rem; }
        .edu-card { padding:2rem; background:var(--bg-card); border:1px solid var(--border-light); position:relative; transition:var(--transition); overflow:hidden; }
        .edu-card::before { content:''; position:absolute; top:0; left:0; width:100%; height:2px; background:linear-gradient(90deg, var(--accent), var(--accent-secondary)); transform:translateX(-100%); transition:transform .3s ease; }
        .edu-card:hover::before { transform:translateX(0); }
        .edu-card:hover { border-color:var(--accent); background:var(--bg-card-hover); transform:translateY(-5px); box-shadow:var(--shadow); }
        .edu-year { font-family:'JetBrains Mono', monospace; font-size:.85rem; color:var(--accent); margin-bottom:1rem; letter-spacing:.05em; font-weight:600; padding:.3rem .8rem; }
        .edu-card h3 { font-size:1.5rem; margin-bottom:.5rem; color:var(--text-primary); font-weight:600; text-transform:uppercase; }
        .edu-institution { color:var(--text-secondary); margin-bottom:1.5rem; font-size:1rem; }
        .edu-location { display:inline-flex; align-items:center; gap:.5rem; font-size:.9rem; color:var(--text-muted); margin-left:1rem; }
        .location-icon { width:16px; height:16px; stroke:var(--accent); fill:none; stroke-width:2; }
        .edu-skills { display:flex; flex-wrap:wrap; gap:.5rem; margin-top:1.5rem; }
        .edu-skill { padding:.3rem .8rem; background:transparent; border:1px solid var(--border-light); font-size:.75rem; color:var(--text-muted); transition:var(--transition); text-transform:uppercase; letter-spacing:.05em; }
        .edu-skill:hover { border-color:var(--accent); color:var(--accent); background:var(--accent-glow); }

        /* Projects */
        .project-item { padding:2rem 0; border-bottom:1px solid var(--border-light); display:grid; grid-template-columns:120px 1fr auto; gap:2rem; align-items:center; transition:var(--transition); position:relative; overflow:hidden; }
        .project-item::before { content:''; position:absolute; left:0; top:0; height:100%; width:2px; background:linear-gradient(180deg, var(--accent), var(--accent-secondary)); transform:translateX(-100%); transition:transform .3s ease; }
        .project-item:hover::before { transform:translateX(0); }
        .project-item:hover { padding-left:1rem; background:var(--bg-card); }
        .project-year { font-family:'JetBrains Mono', monospace; font-size:.9rem; color:var(--accent); font-weight:600; padding:.4rem .8rem; }
        .project-info h3 { font-family:'Space Grotesk',sans-serif; font-size:1.8rem; font-weight:700; margin-bottom:.5rem; text-transform:uppercase; transition:color .3s; }
        .project-item:hover h3 { color:var(--accent); }
        .project-info p { color:var(--text-secondary); line-height:1.6; font-size:.95rem; }
        .project-tags { display:flex; gap:.5rem; flex-wrap:wrap; }
        .tag { padding:.4rem .8rem; background:transparent; border:1px solid var(--border-light); font-size:.7rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:.05em; transition:var(--transition); }
        .tag:hover { border-color:var(--accent); color:var(--accent); background:var(--accent-glow); }

        /* Experience */
        .experience { padding:8rem 0; background:var(--bg-secondary); position:relative; overflow:hidden; }
        .timeline-wrapper { max-width:1400px; margin:0 auto; padding:0 3rem; }
        .timeline { position:relative; padding:2rem 0; }
        .timeline::before { content:''; position:absolute; left:50%; top:0; height:100%; width:2px; background:linear-gradient(180deg, transparent, var(--accent), var(--accent-secondary), transparent); transform:translateX(-50%); }
        .timeline-item { position:relative; margin-bottom:4rem; display:grid; grid-template-columns:1fr 1fr; gap:4rem; align-items:center; }
        .timeline-dot { position:absolute; left:50%; top:50%; width:20px; height:20px; background:var(--bg-primary); border:3px solid var(--accent); border-radius:50%; transform:translate(-50%,-50%); z-index:2; transition:all .3s ease; }
        .timeline-item:hover .timeline-dot { background:var(--accent); box-shadow:0 0 30px var(--accent-glow); transform:translate(-50%,-50%) scale(1.2); }
        .timeline-content { padding:2rem; background:var(--bg-card); border:1px solid var(--border-light); position:relative; transition:var(--transition); }
        .timeline-item:hover .timeline-content { border-color:var(--accent); transform:translateY(-5px); box-shadow:var(--shadow); }
        .timeline-date { font-family:'JetBrains Mono', monospace; font-size:.75rem; color:var(--accent); text-transform:uppercase; letter-spacing:.1em; margin-bottom:1rem; }
        .timeline-title { font-size:1.5rem; font-weight:600; color:var(--text-primary); margin-bottom:.5rem; }
        .timeline-company { color:var(--text-secondary); font-size:1rem; margin-bottom:1.5rem; }
        .timeline-achievements { list-style:none; padding:0; }
        .timeline-achievements li { position:relative; padding-left:1.5rem; margin-bottom:.5rem; color:var(--text-secondary); font-size:.9rem; line-height:1.6; }
        .timeline-achievements li::before { content:'▸'; position:absolute; left:0; color:var(--accent); }
        .timeline-empty { opacity:0; pointer-events:none; }

        /* Skills */
        .skills-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:2rem; }
        .skill-card { padding:2rem; background:var(--bg-card); border:1px solid var(--border-light); transition:var(--transition); position:relative; overflow:hidden; }
        .skill-card::after { content:''; position:absolute; top:-50%; right:-50%; width:200%; height:200%; background:radial-gradient(circle, var(--accent-glow) 0%, transparent 70%); opacity:0; transition:opacity .3s ease; pointer-events:none; }
        .skill-card:hover::after { opacity:1; }
        .skill-card:hover { border-color:var(--accent); transform:translateY(-5px); box-shadow:var(--shadow); }
        .skill-number { font-family:'JetBrains Mono', monospace; font-size:3rem; font-weight:700; color:var(--accent); margin-bottom:1rem; }
        .skill-card h3 { font-size:1.5rem; margin-bottom:1rem; color:var(--text-primary); }
        .skill-card p { color:var(--text-secondary); line-height:1.6; }

        /* Contact */
        .contact-wrapper { display:grid; grid-template-columns:1fr 1fr; gap:6rem; align-items:start; position:relative; z-index:2; }
        .contact-title { font-family:'Space Grotesk',sans-serif; font-size:clamp(2.5rem,4vw,3.5rem); font-weight:700; line-height:1.1; margin-bottom:2rem; letter-spacing:-.02em; }
        .contact-title span { display:block; color:var(--text-secondary); }
        .contact-description { color:var(--text-secondary); margin-bottom:3rem; font-size:1.1rem; }
        .contact-info-grid { display:flex; flex-direction:column; gap:0; }
        .contact-info-item { display:flex; align-items:center; gap:1.5rem; padding:1.5rem 0; border-bottom:1px solid var(--border-light); transition:var(--transition); cursor:pointer; position:relative; }
        .contact-info-item::after { content:'→'; position:absolute; right:0; color:var(--accent); opacity:0; transform:translateX(-10px); transition:var(--transition); }
        .contact-info-item:hover { padding-left:1rem; }
        .contact-info-item:hover::after { opacity:1; transform:translateX(0); }
        .contact-icon { width:20px; height:20px; stroke:var(--text-muted); transition:var(--transition); flex-shrink:0; }
        .contact-info-item:hover .contact-icon { stroke:var(--accent); transform:scale(1.1); }
        .contact-info-content h3 { font-size:.75rem; color:var(--text-muted); margin-bottom:.25rem; text-transform:uppercase; letter-spacing:.1em; }
        .contact-info-content a { color:var(--text-primary); text-decoration:none; font-size:.95rem; transition:color .3s; }
        .contact-info-content a:hover { color:var(--accent); }
        .schedule-call-btn { display:inline-flex; align-items:center; gap:.75rem; padding:0; background:transparent; color:var(--text-primary); text-decoration:none; font-weight:500; font-size:.9rem; text-transform:uppercase; letter-spacing:.1em; position:relative; transition:var(--transition); margin-top:3rem; }
        .schedule-call-btn::after { content:''; position:absolute; bottom:-8px; left:0; width:0; height:1px; background:var(--accent); transition:width .3s ease; }
        .schedule-call-btn:hover::after { width:100%; }
        .schedule-call-btn:hover { color:var(--accent); transform:translateX(5px); }
        .schedule-icon { width:40px; height:40px; border:1px solid var(--border-light); display:flex; align-items:center; justify-content:center; transition:var(--transition); }
        .schedule-call-btn:hover .schedule-icon { border-color:var(--accent); background:var(--accent-glow); transform:rotate(15deg); }
        .contact-form { display:grid; gap:2rem; }
        .form-group { position:relative; }
        .form-group input, .form-group textarea { width:100%; padding:1rem 0; background:transparent; border:none; border-bottom:1px solid var(--border-light); color:var(--text-primary); font-family:inherit; transition:var(--transition); font-size:1rem; }
        .form-group input:focus, .form-group textarea:focus { outline:none; border-color:var(--accent); }
        .form-group label { position:absolute; left:0; top:1rem; color:var(--text-muted); font-size:.9rem; transition:var(--transition); pointer-events:none; }
        .form-group input:focus ~ label, .form-group input:not(:placeholder-shown) ~ label, .form-group textarea:focus ~ label, .form-group textarea:not(:placeholder-shown) ~ label { top:-.5rem; font-size:.75rem; color:var(--accent); }
        .form-submit { width:auto; padding:0; background:transparent; color:var(--text-primary); border:none; font-size:.9rem; font-weight:500; cursor:pointer; transition:var(--transition); justify-self:start; text-transform:uppercase; letter-spacing:.1em; position:relative; display:inline-flex; align-items:center; gap:1rem; }
        .form-submit::after { content:'→'; display:inline-block; transition:transform .3s ease; }
        .form-submit:hover { color:var(--accent); }
        .form-submit:hover::after { transform:translateX(5px); }
        .form-submit-underline { position:absolute; bottom:-8px; left:0; width:100%; height:1px; background:var(--border-light); }
        .form-submit-underline::after { content:''; position:absolute; left:0; top:0; width:0; height:100%; background:var(--accent); transition:width .3s ease; }
        .form-submit:hover .form-submit-underline::after { width:100%; }

        /* Footer */
        footer { padding:6rem 3rem 3rem; background:var(--bg-primary); border-top:1px solid var(--border-light); position:relative; overflow:hidden; }
        .footer-container { max-width:1400px; margin:0 auto; }
        .footer-content { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:4rem; }
        .footer-brand-section { max-width:400px; }
        .footer-logo { font-family:'Space Grotesk',sans-serif; font-size:2.5rem; font-weight:700; letter-spacing:-.02em; background:linear-gradient(135deg, var(--accent), var(--accent-secondary)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; display:inline-block; margin-bottom:1rem; }
        .footer-tagline { color:var(--text-muted); font-size:.9rem; line-height:1.6; margin-bottom:2rem; }
        .live-time { font-family:'JetBrains Mono', monospace; font-size:.8rem; color:var(--text-muted); margin-top:1rem; display:flex; align-items:center; gap:.5rem; }
        .live-time::before { content:''; width:6px; height:6px; background:var(--accent); border-radius:50%; animation:pulse 2s infinite; }
        @keyframes pulse { 0%,100%{opacity:1; transform:scale(1)} 50%{opacity:.5; transform:scale(1.2)} }
        .footer-links { display:flex; gap:4rem; }
        .footer-column h4 { font-size:.75rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:.1em; margin-bottom:1rem; font-weight:600; }
        .footer-column ul { list-style:none; padding:0; }
        .footer-column li { margin-bottom:.75rem; }
        .footer-column a { color:var(--text-secondary); text-decoration:none; font-size:.9rem; transition:color .3s; position:relative; }
        .footer-column a:hover { color:var(--accent); }
        .footer-bottom { padding-top:2rem; border-top:1px solid var(--border-light); display:flex; justify-content:space-between; align-items:center; }
        .footer-copyright { color:var(--text-muted); font-size:.8rem; }
        .footer-social { display:flex; gap:1rem; }
        .social-link { width:36px; height:36px; border:1px solid var(--border-light); display:flex; align-items:center; justify-content:center; text-decoration:none; color:var(--text-secondary); transition:var(--transition); font-size:.9rem; }
        .social-link:hover { border-color:var(--accent); color:var(--accent); transform:translateY(-3px); background:var(--accent-glow); }
        .github-icon { width:18px; height:18px; fill:currentColor; }

        /* Animations & Utilities */
        @keyframes fadeInUp { from{opacity:0; transform:translateY(30px)} to{opacity:1; transform:translateY(0)} }
        @keyframes fadeIn { from{opacity:0; transform:translateX(-10px)} to{opacity:1; transform:translateX(0)} }
        @keyframes countUp { from{opacity:0; transform:translateY(20px)} to{opacity:1; transform:translateY(0)} }
        .reveal { opacity:0; transform:translateY(30px); transition:all .8s cubic-bezier(.4,0,.2,1); }
        .reveal.active { opacity:1; transform:translateY(0); }
        .scroll-progress { position:fixed; top:0; left:0; width:0%; height:2px; background:linear-gradient(90deg, var(--accent), var(--accent-secondary)); z-index:10001; transition:width .1s ease; }
        .menu-toggle { display:none; flex-direction:column; gap:4px; cursor:pointer; z-index:1002; }
        .menu-toggle span { width:25px; height:2px; background:var(--text-primary); transition:var(--transition); }
        .menu-toggle.active span:nth-child(1) { transform:rotate(45deg) translate(5px,5px); }
        .menu-toggle.active span:nth-child(2) { opacity:0; }
        .menu-toggle.active span:nth-child(3) { transform:rotate(-45deg) translate(7px,-6px); }

        @media (max-width:768px) {
          .cursor,.cursor-dot{ display:none; } *{ cursor:auto; }
          nav{ padding:1.5rem 2rem; } .nav-tagline{ display:none; }
          .menu-toggle{ display:flex; }
          .nav-menu{ position:fixed; top:0; right:-100%; width:100%; height:100vh; background:var(--bg-primary); flex-direction:column; justify-content:center; align-items:center; transition:right .3s ease; }
          .nav-menu.active{ right:0; }
          .theme-switch{ margin-left:auto; margin-right:1rem; }
          .hero{ padding:0 2rem; margin-top:80px; }
          .hero-title{ font-size:clamp(2rem,7vw,3.5rem); }
          .hero-cta{ flex-direction:column; align-items:flex-start; gap:2rem; }
          section{ padding:4rem 2rem; }
          .about-grid{ grid-template-columns:1fr; gap:2rem; }
          .stats{ grid-template-columns:1fr; gap:2rem; }
          .education-cards{ grid-template-columns:1fr; }
          .project-item{ grid-template-columns:1fr; padding:2rem 0; gap:1rem; }
          .project-year{ margin-bottom:1rem; }
          .timeline::before{ left:20px; }
          .timeline-item{ grid-template-columns:1fr; padding-left:50px; }
          .timeline-dot{ left:20px; }
          .timeline-empty{ display:none; }
          .skills-grid{ grid-template-columns:1fr; }
          .contact-wrapper{ grid-template-columns:1fr; gap:3rem; }
          .footer-content{ flex-direction:column; gap:3rem; }
          .footer-links{ flex-direction:column; gap:2rem; }
          .footer-bottom{ flex-direction:column; gap:1.5rem; text-align:center; }
        }
    </style>
</head>
<body>
    <!-- Scroll Progress Bar -->
    <div class="scroll-progress"></div>

    <!-- Loading Screen -->
    <div class="loader-wrapper"><div class="loader-logo"><div class="loader-logo-text">${escapeHtml(initials || brandText || "")}</div></div></div>

    <!-- Custom Cursor -->
    <div class="cursor"></div>
    <div class="cursor-dot"></div>

    <!-- Navigation -->
    <nav id="navbar">
      <div class="nav-container">
        <div class="nav-left">
          <a href="#" class="logo"><span class="logo-text">${escapeHtml(brandDot)}</span></a>
          ${tagline ? `<span class="nav-tagline">${escapeHtml(tagline)}</span>` : ""}
        </div>
        <div class="menu-toggle" id="menuToggle"><span></span><span></span><span></span></div>
        <ul class="nav-menu" id="navMenu">
          <li><a href="#about" class="nav-link">About</a></li>
          <li><a href="#education" class="nav-link">Education</a></li>
          <li><a href="#projects" class="nav-link">Projects</a></li>
          <li><a href="#experience" class="nav-link">Experience</a></li>
          <li><a href="#skills" class="nav-link">Skills</a></li>
          <li><a href="#contact" class="nav-link">Contact</a></li>
          <li><div class="theme-switch" id="themeSwitch"></div></li>
        </ul>
      </div>
    </nav>

    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="hero-title-line" style="--type-scale: ${(Math.max(50, Math.min(200, typeScalePct)) / 100).toFixed(2)}em"><span class="typewriter-main" id="typewriter-main"></span></span>
          <span class="hero-title-line" style="font-size: ${(Math.max(50, Math.min(200, sublineScalePct)) / 100).toFixed(2)}em">${escapeHtml(hero?.subline || tagline || "")}</span>
        </h1>
        <div class="hero-cta">${heroCtasHtml}</div>
      </div>
    </section>

    <section id="about" class="about">
      <div class="section-container">
        <div class="about-grid">
          <div>
            <div class="section-label">About Me</div>
            <h2 class="about-title">${escapeHtml(about?.title || "About")}</h2>
          </div>
          <div>
            ${(Array.isArray(about?.paragraphs) ? about.paragraphs : [])
              .map((p: string) => `<p class="about-text">${escapeHtml(p)}</p>`)
              .join('<p class="about-text" style="margin-top: 2rem;"></p>')}
          </div>
        </div>

        ${stats.length ? `
        <div class="stats">${renderStats()}</div>` : ""}
      </div>
    </section>

    <section id="education" class="education">
      <div class="section-container">
        <div class="section-header">
          <div class="section-label">Academic Journey</div>
          <h2 class="section-title">Education & Foundation</h2>
        </div>
        <div class="education-cards">${renderEducation()}</div>
      </div>
    </section>

    <section id="projects" class="projects">
      <div class="section-container">
        <div class="section-header">
          <div class="section-label">Selected Projects</div>
          <h2 class="section-title">Impact Through ${escapeHtml(site?.brand || "Work")}</h2>
        </div>
        ${renderProjects()}
      </div>
    </section>

    <section id="experience" class="experience">
      <div class="timeline-wrapper">
        <div class="section-header">
          <div class="section-label">Experience</div>
          <h2 class="section-title">Professional Journey</h2>
        </div>
        <div class="timeline">${renderExperience()}</div>
      </div>
    </section>

    <section id="skills" class="skills">
      <div class="section-container">
        <div class="section-header">
          <div class="section-label">Expertise</div>
          <h2 class="section-title">Core Competencies</h2>
        </div>
        <div class="skills-grid">${renderSkills()}</div>
      </div>
    </section>

    <section id="contact" class="contact">
      <div class="section-container">
        <div class="contact-wrapper">
          <div class="contact-left">
            <div class="section-header">
              <div class="section-label">Get In Touch</div>
              <h2 class="contact-title">Let's Build <span>Something Amazing</span></h2>
              ${contactDesc ? `<p class="contact-description">${escapeHtml(contactDesc)}</p>` : ""}
            </div>
            <div class="contact-info-grid">
              ${contactEmail ? `
              <div class="contact-info-item">
                <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                <div class="contact-info-content"><h3>Email</h3><a href="mailto:${escapeAttr(contactEmail)}">${escapeHtml(contactEmail)}</a></div>
              </div>` : ""}
              ${linkedin ? `
              <div class="contact-info-item">
                <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                <div class="contact-info-content"><h3>LinkedIn</h3><a href="${escapeAttr(linkedin)}" target="_blank">Connect with me</a></div>
              </div>` : ""}
              ${calendly ? `
              <div class="contact-info-item">
                <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                <div class="contact-info-content"><h3>Schedule a Call</h3><a href="${escapeAttr(calendly)}" target="_blank">Book a meeting</a></div>
              </div>` : ""}
            </div>
            ${calendly ? `
            <a href="${escapeAttr(calendly)}" target="_blank" class="schedule-call-btn"><div class="schedule-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></div>Schedule a Call</a>` : ""}
          </div>
          <div class="contact-right">
            <form class="contact-form" id="contactForm">
              <div class="form-group"><input type="text" id="name" name="name" placeholder=" " required><label for="name">Your Name</label></div>
              <div class="form-group"><input type="email" id="email" name="email" placeholder=" " required><label for="email">Your Email</label></div>
              <div class="form-group"><textarea id="message" name="message" placeholder=" " rows="5" required></textarea><label for="message">Your Message</label></div>
              <button type="submit" class="form-submit">Send Message<span class="form-submit-underline"></span></button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <footer>
      <div class="footer-container">
        <div class="footer-content">
          <div class="footer-brand-section">
            <div class="footer-logo">${escapeHtml(brandDot)}</div>
            ${tagline ? `<p class="footer-tagline">${escapeHtml(tagline)}</p>` : ""}
            <div class="live-time" id="liveTime">Loading time...</div>
          </div>
          <div class="footer-links">
            <div class="footer-column"><h4>Quick Links</h4><ul>
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul></div>
            <div class="footer-column"><h4>Connect</h4><ul>
              ${linkedin ? `<li><a href="${escapeAttr(linkedin)}" target="_blank">LinkedIn</a></li>` : ""}
              ${contactEmail ? `<li><a href="mailto:${escapeAttr(contactEmail)}">Email</a></li>` : ""}
              ${github ? `<li><a href="${escapeAttr(github)}" target="_blank">GitHub</a></li>` : ""}
            </ul></div>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="footer-copyright">© ${new Date().getFullYear()} ${escapeHtml(brandText)}</div>
          <div class="footer-social">
            ${linkedin ? `<a href="${escapeAttr(linkedin)}" class="social-link" target="_blank">in</a>` : ""}
            ${github ? `<a href="${escapeAttr(github)}" class="social-link" target="_blank"><svg class="github-icon" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg></a>` : ""}
            ${contactEmail ? `<a href="mailto:${escapeAttr(contactEmail)}" class="social-link">@</a>` : ""}
          </div>
        </div>
      </div>
    </footer>

    <script>
      // Loading Screen with fallbacks to avoid stuck state
      function hideLoader(){ const lw = document.querySelector('.loader-wrapper'); if (lw) { lw.classList.add('fade-out'); document.body.style.overflow = 'visible'; } }
      window.addEventListener('load', () => { setTimeout(hideLoader, 800); });
      document.addEventListener('DOMContentLoaded', () => { setTimeout(hideLoader, 2000); });
      setTimeout(hideLoader, 4000);
      // Scroll Progress
      window.addEventListener('scroll', () => {
        const sp = document.querySelector('.scroll-progress');
        if (!sp) return; const sh = document.documentElement.scrollHeight - window.innerHeight; const sc = (window.scrollY / sh) * 100; sp.style.width = sc + '%';
      });
      // Navbar show/hide
      let lastScrollY = window.scrollY; const navbar = document.getElementById('navbar');
      window.addEventListener('scroll', () => { const c = window.scrollY; if (!navbar) return; if (c > 50) navbar.classList.add('scrolled'); else navbar.classList.remove('scrolled'); if (c > lastScrollY && c > 100) navbar.classList.add('hidden'); else navbar.classList.remove('hidden'); lastScrollY = c; });
      // Mobile menu
      const menuToggle = document.getElementById('menuToggle'); const navMenu = document.getElementById('navMenu');
      if (menuToggle && navMenu) menuToggle.addEventListener('click', () => { menuToggle.classList.toggle('active'); navMenu.classList.toggle('active'); });
      document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => { if (menuToggle && navMenu) { menuToggle.classList.remove('active'); navMenu.classList.remove('active'); } }));
      // Typewriter
  const typewriterMain = document.getElementById('typewriter-main');
      const phrases = ${phraseJson};
      let phraseIndex = 0, charIndex = 0, isDeleting = false, typeSpeed = 100;
      function typeMainHeading(){ if(!typewriterMain) return; const current = phrases[phraseIndex] || ''; if(isDeleting){ typewriterMain.textContent = current.substring(0, charIndex - 1); charIndex--; typeSpeed = 50; typewriterMain.classList.add('typing'); } else { typewriterMain.textContent = current.substring(0, charIndex + 1); charIndex++; typeSpeed = 100; typewriterMain.classList.add('typing'); } if(!isDeleting && charIndex === current.length){ typeSpeed = 1200; isDeleting = true; typewriterMain.classList.remove('typing'); } else if(isDeleting && charIndex === 0){ isDeleting = false; phraseIndex = (phraseIndex + 1) % Math.max(phrases.length, 1); typeSpeed = 500; } setTimeout(typeMainHeading, typeSpeed); }
      setTimeout(typeMainHeading, 1000);
      // Cursor
      const cursor = document.querySelector('.cursor'); const cursorDot = document.querySelector('.cursor-dot'); let mouseX=0, mouseY=0, cursorX=0, cursorY=0, dotX=0, dotY=0;
      document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
      (function anim(){ if(cursor){ cursorX += (mouseX - cursorX) * 0.1; cursorY += (mouseY - cursorY) * 0.1; (cursor).style.left = cursorX + 'px'; (cursor).style.top = cursorY + 'px'; } if(cursorDot){ dotX += (mouseX - dotX) * 0.9; dotY += (mouseY - dotY) * 0.9; (cursorDot).style.left = dotX + 'px'; (cursorDot).style.top = dotY + 'px'; } requestAnimationFrame(anim); })();
      const hoverSel = 'a, button, .project-item, .skill-card, .edu-card, .contact-info-item, .form-submit, .stat, .theme-switch, .social-link, .tag, .edu-skill, .timeline-item, .schedule-call-btn, .btn-hero';
      document.querySelectorAll(hoverSel).forEach(el => { el.addEventListener('mouseenter', () => cursor && cursor.classList.add('hover')); el.addEventListener('mouseleave', () => cursor && cursor.classList.remove('hover')); });
      // Smooth anchor offset for fixed nav
      document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', function(e){ const href = this.getAttribute('href'); if(href && href.startsWith('#')){ e.preventDefault(); const target = document.querySelector(href); if(target){ const off = 80; const pos = target.offsetTop - off; window.scrollTo({ top: pos, behavior: 'smooth' }); } } }));
      // Reveal on scroll
      const revealEls = document.querySelectorAll('.reveal'); function revealOnScroll(){ revealEls.forEach((el, i)=>{ const top = el.getBoundingClientRect().top; const h = window.innerHeight; if(top < h - 100) setTimeout(()=> el.classList.add('active'), i * 50); }); }
      window.addEventListener('scroll', revealOnScroll); revealOnScroll();
      // Stats counters
      const statsObserver = new IntersectionObserver((entries)=>{ entries.forEach(entry=>{ if(entry.isIntersecting){ const counters = entry.target.querySelectorAll('[data-target]'); counters.forEach(c=>{ if(!c.classList.contains('counted')){ c.classList.add('counted'); const target = parseInt(c.getAttribute('data-target')||'0'); const duration = 2000; const step = target / (duration / 16); let current = 0; const update = ()=>{ current += step; if(current < target){ c.textContent = Math.floor(current); requestAnimationFrame(update); } else { c.textContent = target; } }; update(); } }); const circles = entry.target.querySelectorAll('.stat-circle-progress'); circles.forEach(circle => circle.style.animation = 'fillCircle 2s ease-out forwards'); } }); }, { threshold:.5 });
      const statsSection = document.querySelector('.stats'); if(statsSection) statsObserver.observe(statsSection);
      // Active nav link
  const sections = document.querySelectorAll('section[id]'); const navLinks = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', ()=>{ let current=''; sections.forEach((sec)=>{ const el = sec; const top = (el && el.offsetTop) || 0; if(pageYOffset >= top - 200) current = el.getAttribute('id') || ''; }); navLinks.forEach((l)=>{ l.classList.remove('active'); const href = String(l.getAttribute('href')||''); if(href.slice(1) === current) l.classList.add('active'); }); });
      // Contact form -> POST /api/contact (if exists)
      const contactForm = document.getElementById('contactForm');
      if(contactForm){ contactForm.addEventListener('submit', async (e) => {
        e.preventDefault(); const formData = new FormData(contactForm); const data = Object.fromEntries(formData);
        const btn = contactForm.querySelector('.form-submit'); const orig = btn ? btn.innerHTML : '';
        if(btn){ btn.innerHTML = 'Sending...<span class="form-submit-underline"></span>'; btn.disabled = true; }
        try { const res = await fetch('/api/contact', { method:'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify(data) }); const j = await res.json().catch(()=>({})); if(!res.ok || !j.ok) throw new Error(j.error || 'Failed'); if(btn){ btn.innerHTML = 'Message Sent ✓<span class="form-submit-underline"></span>'; } (contactForm).reset(); setTimeout(()=>{ if(btn){ btn.innerHTML = orig; btn.disabled = false; } }, 3000); } catch(err){ if(btn){ btn.innerHTML = 'Failed. Try again<span class="form-submit-underline"></span>'; setTimeout(()=>{ btn.innerHTML = orig; btn.disabled = false; }, 2500); } }
      }); }
      // Theme toggle
  const themeToggle = document.getElementById('themeSwitch'); const currentTheme = localStorage.getItem('theme') || 'dark'; if(currentTheme==='light') document.body.classList.add('light-mode');
  if(themeToggle) themeToggle.addEventListener('click', ()=>{ document.body.classList.toggle('light-mode'); const isLight = document.body.classList.contains('light-mode'); localStorage.setItem('theme', isLight ? 'light' : 'dark'); themeToggle.style.transform = 'rotate(360deg)'; setTimeout(()=>{ themeToggle.style.transform=''; }, 300); });
      // Live time (defaults to local TZ)
  function updateLiveTime(){ const now = new Date(); const time = now.toLocaleTimeString(); const date = now.toLocaleDateString(undefined, { weekday:'short', month:'short', day:'numeric' }); const el = document.getElementById('liveTime'); if(el) el.textContent = date + ' • ' + time; }
      updateLiveTime(); setInterval(updateLiveTime, 1000);
      // Keyboard shortcuts
  document.addEventListener('keydown', (e)=>{ const activeTag = (document.activeElement && (document.activeElement.tagName || '').toLowerCase()) || ''; const inInput = ['input','textarea'].includes(activeTag); if((e.key==='k'||e.key==='K') && !inInput){ e.preventDefault(); window.scrollTo({ top:0, behavior:'smooth' }); } if((e.key==='t'||e.key==='T') && !inInput){ e.preventDefault(); const t = document.getElementById('themeSwitch'); t && t.dispatchEvent(new Event('click')); } const map = { '1':'#about','2':'#education','3':'#projects','4':'#experience','5':'#skills','6':'#contact' }; const sel = map[e.key]; if(sel && !inInput){ e.preventDefault(); const target = document.querySelector(sel); if(target){ const off = 80; const pos = (target).offsetTop ? (target).offsetTop - off : 0; window.scrollTo({ top: pos, behavior:'smooth' }); } } });
      // Parallax hero
  window.addEventListener('scroll', ()=>{ const sc = window.pageYOffset; const hc = document.querySelector('.hero-content'); if(hc && sc < window.innerHeight){ hc.style.transform = 'translateY(' + (sc * 0.5) + 'px)'; hc.style.opacity = String(1 - (sc / window.innerHeight)); } });
      // Magnetic buttons
  const magnetic = document.querySelectorAll('.btn-hero, .social-link, .schedule-call-btn'); magnetic.forEach((el)=>{ el.addEventListener('mousemove', (e)=>{ const r = el.getBoundingClientRect(); const x = e.clientX - r.left - r.width/2; const y = e.clientY - r.top - r.height/2; el.style.transform = 'translate(' + (x*0.2) + 'px, ' + (y*0.2) + 'px)'; }); el.addEventListener('mouseleave', ()=>{ el.style.transform=''; }); });
    </script>
</body>
</html>`;

    return new NextResponse(html, { 
      status: 200, 
      headers: { 
        "Content-Type": "text/html; charset=utf-8", 
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        "Pragma": "no-cache",
        "Expires": "0"
      } 
    });
  } catch (e) {
    return new NextResponse(
      "<!doctype html><html><body style=\"background:#0d0d0d;color:#e5e7eb;font-family:sans-serif\"><div style=\"padding:16px\"><strong>Failed to render.</strong></div></body></html>",
      { status: 500, headers: { "Content-Type": "text/html" } }
    );
  }
}

function escapeHtml(s: any): string {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
}
function escapeAttr(s: any): string {
  return escapeHtml(s).replace(/'/g, "&#39;");
}

function getInitials(name: string): string {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "";
  const letters = parts.slice(0, 2).map((p) => p[0]).join("");
  return letters.toUpperCase();
}


