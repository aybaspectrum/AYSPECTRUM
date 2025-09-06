# Deploy / Local run notes

Local environment
- Node: use a supported Node version (install via nvm/asdf). Recommended: Node LTS (check Next.js docs).
- pnpm: v10.15.1 (Corepack or global).

Required environment variables (local .env)
- None required for the minimal boilerplate. Add env variables here as you add services (DB, OAuth, etc.).

Local steps
1. Install deps
   pnpm install

2. Start dev server
   pnpm run dev
   - Open http://localhost:3000

3. Production build
   pnpm run build
   pnpm run start

CI / Vercel
- For Vercel, set Node version and ensure it uses pnpm:
  - Add `packageManager` in package.json (already set).
  - Ensure `pnpm` is available in build environment or enable Corepack.

Cleaning and lockfile
- If you want a fresh lockfile after pruning:
  - rm -rf node_modules pnpm-lock.yaml
  - pnpm install

Rollback / backups
- A backup branch `backup/pre-prune-...` exists in repo history before pruning. Restore via git if needed.

Contact
- Document any new deployment steps here as you add services (DB, external APIs, workers).
