## Spec 001 — Spectrum Compass v1.0

### Summary
- Deliver a lightweight web Compass that converts a few short user inputs into a single Insight Statement and an optional curated Path.
- Core value: deliver clarity (the "Aha!" moment) quickly with minimal friction and no auth required for the initial flow.

### Scope (MVP)
- Landing onboarding with 4 guided prompts and single-input node creation.
- Canvas showing nodes and small visual differentiation by node type.
- "Find the connections" action → call backend LLM abstraction procedure → produce Insight Statement.
- "Explore this Theme" modal: curated resource list from a RAG service.
- Create a Path (first-small-step) and persist step to DB.
- Step completion flow with optional journal entry (persisted encrypted).
- Analytics for "report bad result".

### Out of scope (v1 exclusions)
- Full auth flows (deferred)
- Team/organization Strategic Map features (deferred)
- Complex multi-agent orchestration

### Acceptance criteria
- FCP < 2s on typical dev hardware for landing page.
- Unauthenticated users can create nodes and see Insight Statement.
- All user inputs sanitized server-side (no XSS in stored or served content).
- Insight generation errors are surfaced gracefully and logged for analytics.
- "Explore this Theme" returns up to 10 resources with title, summary, and safe links (rel="noopener noreferrer").
- Journal entries are stored encrypted at rest and associated with user_id when auth is added.
- All endpoints use publicProcedure for unauthenticated flows where applicable.

### User flows
1. First Visit
   - User visits `/`.
   - H1: "Start Your Map" + one auto-focused text input.
   - Subsequence prompts follow the 4-step sequence.
   - Each submitted input creates a node on the canvas.

2. Aha Moment
   - After 4 nodes, "Find the connections" button appears.
   - Clicking calls backend procedure `insight.synthesizeTheme(nodes[])`.
   - While awaiting response show loading indicator.
   - On success show Insight Statement prominently.
   - On error show message and track analytics.

3. Explore & Path
   - From Insight, user can "Explore this Theme" (modal list).
   - From any node user may create a Path first step (one-liner).
   - Save step persisted via `path.create` procedure.
   - Mark step complete → show journal modal → save journal via `journal.createEncrypted`.

### Data model (high-level)
- nodes: id, text (sanitized), type, createdAt, sessionId/userId?
- insights: id, text (sanitized), nodesSnapshot, createdAt, source
- resources: title, summary, url, source
- paths: id, nodeId, stepText, createdAt, userId
- journals: id, pathId, summaryEncrypted, takeawayEncrypted, createdAt, userId
- analytics: id, event, payload(json), createdAt

### API surfaces (JStack procedures)
- publicProcedure node.create({ text, type?, sessionId })
- publicProcedure insight.synthesizeTheme({ nodes }) → calls LLM / RAG
- publicProcedure resources.fetchForTheme({ themeText }) → returns resources[]
- publicProcedure path.create({ nodeId, stepText, userId? })
- publicProcedure path.complete({ pathId, userId?, journal? })
- publicProcedure journal.createEncrypted({ pathId, summary, takeaway, userId? })
- publicProcedure analytics.track({ event, payload })

### Security & privacy
- Use DOMPurify or isomorphic-dompurify server-side to sanitize input.
- Encrypt journal content before storing (engineable via libs in server).
- All outgoing links set rel="noopener noreferrer".
- Implement prompt injection mitigations in LLM templates.

### Engineering tasks (initial tickets)
- FE: Build landing page and single-input node creation (React + Canvas).
- FE: Guided prompt manager to iterate 4 prompts.
- FE: Canvas UI + node visual types.
- BE: Create node.create procedure with sanitization.
- BE: insight.synthesizeTheme procedure skeleton (LLM adapter + sanitization).
- BE: resources.fetchForTheme procedure (RAG adapter stub).
- BE: path.create, path.complete, journal.createEncrypted, analytics.track.
- Infra: Add tables using Drizzle ORM (nodes, insights, resources, paths, journals, analytics).
- QA: Add tests for sanitization and insight error paths.

### Dev notes / implementation hints
- Keep onboarding logic client-side; persist only nodes needed for Insight call.
- Use server-side sanitization as single source of truth (DOMPurify on backend).
- RAG service: index `spec-kit/agent` + `rag/` content for relevance.
- For now persist sessionId for unauthenticated users; migrate to userId when auth added.
- Instrument `analytics.track` for "bad result" reports carrying nodes snapshot.

### Deliverables
- Spec file (this document)
- FE prototype at `/` implementing onboarding + Insight stub
- BE procedures and DB migrations for persisted objects
- Minimal unit/integration tests for critical flows

### Owner & branch
- Suggested branch: spec/spectrum-compass-v1
- Suggested commit message: feat(spec): add Spectrum Compass v1 spec and initial tasks
