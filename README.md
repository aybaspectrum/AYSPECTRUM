# AYSPECTRUM — Final Boilerplate

Minimal Next.js + JStack starter tuned for local development and future feature work.

Quick start (pnpm)
1. Ensure pnpm is available (recommended via Corepack):
	- corepack enable
	- corepack prepare pnpm@10.15.1 --activate
2. Install:
	- pnpm install
3. Run dev server:
	- pnpm run dev
4. Build:
	- pnpm run build
5. Start production server:
	- pnpm run start

Notes
- This repo is intentionally minimal: auth, debug endpoints and analyzer artifacts were removed.
- `packageManager` is set to `pnpm@10.15.1` — use pnpm for all package tasks.
- Backend logic lives under `src/server/` following JStack conventions; frontend under `src/app/`.

Documentation
- SpectrumX docs live under `/spectrumx`.
- Two key sections are available in the UI header and sidebar:
	- AI Complexity (Whitepaper): `/spectrumx/whitepaper`
	- AI Fluency (4D Framework): `/spectrumx/fluency`

Contributing
- Create feature branches off `dev`.
- Keep commits small and focused.
- Run `pnpm run build` before opening PRs.
