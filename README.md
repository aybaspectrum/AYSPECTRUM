## AYSPECTRUM — Final BoilerPlate (branch: cleanup/remove-auth)

This repository is prepared as a minimal, production-ready Next.js + JStack boilerplate tailored for future Spectrum projects.

What's included:
- Next.js (App Router) with TypeScript
- Server-side plumbing under `src/server` (JStack routers)
- Drizzle ORM schema and migration scripts in `drizzle/`
- App shell and core UI components in `src/app/components/`

Notes:
- Authentication was intentionally removed for a minimal public tool experience (no NextAuth in this branch).
- Bundle analysis artifacts were removed; if you need bundle analysis in future, re-enable `@next/bundle-analyzer` and the `analyze` script.

Usage:
- Development: `pnpm dev`
- Build: `pnpm build`
- Start: `pnpm start`

This branch is intended to be a stable starting point for new Spectrum projects. Update project-specific docs and environment variables as needed.
