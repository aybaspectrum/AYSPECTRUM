## Instafolio + Portfolio Review (Spec)

Date: 2025-09-16
Repo: AYSPECTRUM (branch: SpecAYAIv1)

### scope

- Analyze Instafolio and Portfolio features, including routes, layout, data flow, and UI.
- Identify issues and propose improvements across UX, accessibility, performance, and code quality.
- Capture applied low-risk fixes and next steps.

### overview

Instafolio delivers two render modes driven by a single data source (`src/data/portfolio.json`):

- Native render (VersionN1 and root Instafolio) via server components.
- Embeddable render (VersionKAZ) via an iframe (`/api/portfolio/html`).

Portfolio feature contains:
- A handcrafted portfolio page (`/portfolio`) using curated TypeScript data (`src/data/portfolio.ts`).
- A "custom" page (`/portfolio/custom`) that can toggle between iframe embed and native render using the same JSON as Instafolio.

### architecture and data flow

- Source of truth: `src/data/portfolio.json` (hero, about, stats, education, skills, projects, experiences, social, contact, embed, site).
- Native renderers:
  - `src/app/instafolio/page.tsx` (server component) reads JSON via fs and renders sections.
  - `src/app/instafolio/version-n1/page.tsx` re-exports the native renderer.
  - `src/app/portfolio/custom/page.tsx` duplicates native rendering logic and also supports an embed toggle.
- Embeddable renderer:
  - `src/app/instafolio/version-kaz/page.tsx` shows an iframe to `/api/portfolio/html` with a hoverable embed info panel.
- Layout:
  - `src/app/instafolio/layout.tsx` provides header + sidebar navigation.

### key routes (current)

- `/instafolio` → native render from JSON (server component).
- `/instafolio/version-n1` → alias of native.
- `/instafolio/version-kaz` → iframe embedded view.
- `/instafolio/landing` → product landing + server-action contact form.
- `/instafolio/view` → permanent redirect to VersionKAZ.
- `/instafolio/embed-info` → permanent redirect to VersionKAZ.
- `/instafolio/edit` → re-exports admin editor route.
- `/portfolio` → handcrafted portfolio page using `src/data/portfolio.ts`.
- `/portfolio/custom` → toggle between embedded (`/api/portfolio/html`) and native JSON render.

Note: Demo/placeholder routes were removed (per maintainer note) or converted to redirects.

### ui/ux review

- Visual language: consistent dark theme, small-caps/eyebrow patterns, compact spacing. Clear sectioning and reasonable readability.
- VersionKAZ embed: good UX with "Embed Info" hover and a properly titled iframe.
- Landing page: clear narrative and CTAs with a server action contact form.
- Navigation: header + sidebar in Instafolio layout; corrected Demo link to `/qazi-wahid`.

Opportunities:
- Shared native renderer: consolidate duplicated section rendering between Instafolio root and `/portfolio/custom` into a single component.
- Add `loading.tsx` and `error.tsx` under `instafolio/` for better perceived performance and error handling.
- Improve focus/hover states contrast for accessibility (already decent but can be enhanced for WCAG AA on dark backgrounds).

### accessibility

- External links use `rel="noreferrer"` with `target="_blank"`.
- Iframe includes `title` attributes.
- Replace raw `<img>` in native renderers with `next/image` where possible for better alt handling and optimization (already used in `/portfolio`).

### performance

- Dynamic fs reads ensure up-to-date JSON renders. Acceptable for admin/edit flow; could adopt ISR (`revalidate`) when stability is desired.
- Iframe approach is light and cache-friendly for embeddable distribution.
- Deduplicate shared UI to reduce bundle.

### code quality and typing

- Next.js 15 page typing: `searchParams` is Promise-based for server components. Updated in `/portfolio/custom` to resolve type errors.
- Empty placeholder files found: `instafolio/_components/EditToolbar.tsx`, `components/portfolio/ay-portfolio-view.tsx`. Remove or implement.
- Consider formal `PortfolioData` type mirroring the JSON schema and reuse across renderers for safety.

### changes applied (low-risk)

1) Fixed navigation link in Instafolio layout:
- `instafolio/layout.tsx`: `/qaziwahid` → `/qazi-wahid`.

2) Standardized redirects to permanent (308):
- `instafolio/view/page.tsx` → `permanentRedirect("/instafolio/version-kaz")`.
- `instafolio/embed-info/page.tsx` → `permanentRedirect("/instafolio/version-kaz")`.

3) Next.js 15 typing fix:
- `portfolio/custom/page.tsx`: made `searchParams` Promise-based and awaited it.

Build/Typecheck: PASS (Next.js 15.5.2). Lint was skipped by build.

### open issues

- Duplicated native renderer logic between `instafolio/page.tsx` and `portfolio/custom/page.tsx`.
- Use of raw `<img>` tags in native renderers (optimize to `next/image`).
- Empty placeholder files should be removed or implemented.
- Consider centralizing stable redirects in `next.config.mjs` for clarity and SEO.

### recommendations (prioritized)

1) Routing hygiene
- Add framework-level redirects in `next.config.mjs` for `/instafolio/view` and `/instafolio/embed-info` → `/instafolio/version-kaz` (permanent).
- Ensure any removed demo/placeholder routes are fully deleted to avoid dead routes.

2) Componentize native renderer
- Create `src/components/portfolio/PortfolioRenderer.tsx` encapsulating hero, about, stats, education, skills, projects, experiences, contact. Use it in both Instafolio and `/portfolio/custom`.

3) Image optimization & a11y
- Replace `<img>` with `next/image` in native sections and ensure meaningful `alt` text.

4) UX polish
- Introduce `loading.tsx` and `error.tsx` for Instafolio. Review color contrast for small text on dark backgrounds.

5) Types & schema
- Define `PortfolioData` type that mirrors `portfolio.json` and share it across both renderers. Optionally validate with Zod on read.

### acceptance criteria (for follow-ups)

- Stable redirects live in `next.config.mjs`; no page-level redirect components for fixed paths.
- A single `PortfolioRenderer` powers both Instafolio and `/portfolio/custom` native views.
- All project images use `next/image` without layout shifts; Lighthouse image best practices addressed.
- No empty placeholder files; or they are implemented and referenced.
- Type safety: `PortfolioData` used consistently; no type errors on build; `lint` passes.

### notes

- The maintainer indicated demo and other unnecessary files were removed. This spec assumes those removals are reflected in the repository state; routing and recommendations account for that cleanup.
