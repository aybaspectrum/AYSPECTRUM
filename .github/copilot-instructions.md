# Copilot Instructions for AI Coding Agents

## Project Overview
- This project is a Next.js application using the JStack framework for backend API routing and procedures.
- The architecture separates frontend (in `src/app/`) and backend logic (in `src/server/`).
- Backend routes and procedures are defined using JStack routers and procedures, with a focus on type safety and modularity.

## Key Directories & Files
- `src/app/` — Next.js app directory (frontend, API entrypoint)
  - `api/[[...route]]/route.ts` — Catch-all API route, connects Next.js to JStack backend
- `src/server/` — JStack backend logic
  - `jstack.ts` — JStack initialization and procedure exports
  - `index.ts` — Main appRouter, merges all routers, sets up CORS and error handling
  - `routers/` — Feature routers (e.g., `post-router.ts`)
  - `db/schema.ts` — Database schema (if present)
- `public/` — Static assets
- `drizzle.config.ts`, `wrangler.jsonc` — Configuration for Drizzle ORM and Cloudflare Workers

## Patterns & Conventions
- All backend logic is organized as JStack routers and procedures. Each feature (e.g., posts) gets its own router in `src/server/routers/`.
- Routers are merged in `src/server/index.ts` using `j.mergeRouters`.
- API requests are handled by the catch-all route in `src/app/api/[[...route]]/route.ts`, which delegates to the JStack appRouter.
- Environment variables are typed via the `Env` interface in `jstack.ts`.
- Use `publicProcedure` for unauthenticated endpoints; add custom procedures as needed.

## Developer Workflows
- **Start Dev Server:** `pnpm run dev` (Next.js)
- **Build:** `pnpm run build`
- **Deploy:** Likely via Vercel or Cloudflare Workers (see `wrangler.jsonc`)
- **Database:** Managed via Drizzle ORM (see `drizzle.config.ts`)

## Integration Points
- JStack is the core backend framework; see https://jstack.app/docs for advanced usage.
- Drizzle ORM is used for database access.
- Cloudflare Workers integration is configured via `wrangler.jsonc`.

## Examples
- To add a new API feature:
  1. Create a new router in `src/server/routers/feature-router.ts`.
  2. Import and add it to `mergeRouters` in `src/server/index.ts`.
  3. Access via `/api/feature/procedure`.

- To add a new environment variable, update the `Env` interface in `jstack.ts` and reference via `process.env` or bindings.

---
For more, see the JStack docs: https://jstack.app/docs
