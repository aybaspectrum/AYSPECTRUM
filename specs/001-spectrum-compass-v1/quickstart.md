# Quickstart — Spectrum Compass v1.0

This quickstart verifies essential feature flows end-to-end (happy path).

Prereqs:
- Local Postgres dev instance
- Next.js dev server
- Optional vector DB credentials (for RAG)

Steps:
1. Start Postgres and run Drizzle migrations for nodes, insights, resources, paths, journals, analytics.
2. Start Next.js dev server: pnpm run dev
3. Open `http://localhost:3000/` and complete onboarding: submit 4 prompts.
4. Click "Find the connections" to generate an Insight. Expect a one-sentence Insight and a modal to Explore Theme.
5. From Explore Theme modal, verify up to 10 resources with title, summary, and safe links.
6. Create a Path first step from a node, persist it, and mark it complete to open Journal modal. Save a journal entry.

Validation checklist:
- FCP perceived < 2s on dev machine
- Insight shows one sentence and is sanitized
- Resources list contains <=10 items with valid URLs
- Journal entries persisted encrypted
- Analytics event emitted when user reports bad result
