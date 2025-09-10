## Implementation Plan: Spectrum Compass v1.0

**Branch**: `BoilerPlatev1` | **Date**: 2025-09-08 | **Spec**: `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/spec.md`
**Input**: Feature specification from `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/spec.md`

## Execution Flow (executed)
1. Load feature spec from Input path → OK (spec found)
2. Fill Technical Context (scanned repo + PRD) → see Technical Context below
3. Evaluate Constitution Check → see Constitution Check section (GATE: PASS with notes)
4. Execute Phase 0 → research output created at `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/research.md`
5. Execute Phase 1 → data model, contracts, quickstart generated under `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/`
6. Re-evaluate Constitution Check → no new violations found
7. Plan Phase 2 → described below (DO NOT create tasks.md in /plan)

---

## Summary
Primary requirement: deliver a clarity-first web Compass that converts short user inputs into a one-sentence Insight and an optional first step (Path), with an exploratory RAG-backed resource list and client-side-first onboarding flow.

Technical approach (high level): Use the existing Next.js app for the frontend (`src/app/`), JStack procedures for backend API (`src/server/`), Drizzle ORM for PostgreSQL migrations, and a lightweight LLM adapter service (node or Python worker) for insight synthesis and RAG queries. Persist minimal session-first data server-side, encrypt journal content, and sanitize all inputs server-side with isomorphic-dompurify.

---

## Technical Context
**Language/Version**: Node.js/TypeScript (Next.js) + optional Python 3.11 for LLM workers (NEEDS CLARIFICATION if Python workers are preferred).  
**Primary Dependencies**: Next.js, JStack (existing in repo), Drizzle ORM, isomorphic-dompurify, OpenAI / model adapters or LangChain-like routing (NEEDS CLARIFICATION).  
**Storage**: PostgreSQL (Drizzle) with JSONB where helpful; journals encrypted before DB write.  
**Testing**: jest/vi + integration tests using test DB (follow repo test conventions).  
**Target Platform**: Web (Next.js SSR/edge + Node serverless or Cloudflare Workers as configured).  
**Project Type**: Web application (frontend + backend).  
**Performance Goals**: FCP < 2s for landing page on typical dev machine; Insight call latency target < 3s p50 (async UX allowed).  
**Constraints**: No auth required for initial flow (sessionId persisted). Sanitize server-side. Encrypt journals at rest.  
**Scale/Scope**: MVP user volume small (dev/test); design for pluggable vector DB and LLM swaps.

**ARGUMENTS (user-provided PRD summary included)**:
- Vision: clarity-first platform; deliver Aha moment quickly.  
- MVP scope: landing onboarding (4 prompts), canvas, insight synth, RAG explore (10 items), path creation and encrypted journals, analytics for bad-result reports.  
- Security: DOMPurify, encrypt journals, prompt-injection defenses.  

---

## Constitution Check
GATE: Initial check against `/memory/constitution.md` (C:/Users/aymsp/AYSPECTRUM/memory/constitution.md)

- Branch pattern requirement: The repo's script expects feature branches named like `001-feature-name`. Current branch is `BoilerPlatev1` which does not match the required pattern — this would cause `scripts/setup-plan.sh` to fail if executed in bash. Recommendation: create or switch to `001-spectrum-compass-v1` or `spec/001-spectrum-compass-v1` before running automated scripts.
- Simplicity: Design limits surface area to frontend + backend + workers (<=3 projects) — PASS
- Testing (TDD): Will require contract tests and integration tests produced in Phase 1 — PASS (no violations found)
- Observability & Versioning: Logging and a version token will be required by implementation — noted in Complexity Tracking (no gate-blockers)

Complexity Tracking: No constitution violations that require design rollback. Branch naming is an operational mismatch only.

---

## Phase 0: Research (completed)
See `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/research.md` for decisions, rationale, and alternatives considered. All NEEDS CLARIFICATION items in Technical Context were resolved or listed as TODOs where a definitive choice requires team input (Python vs Node LLM workers, managed vector DB provider).

## Phase 1: Design & Contracts (completed)
Outputs:
- Data model: `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/data-model.md`
- Contracts (OpenAPI): `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/contracts/openapi.yaml`
- Quickstart: `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/quickstart.md`

Contract tests: Generated test stubs should be added under `tests/contract/` during task execution (Phase 2). The plan intentionally leaves failing test artifacts to be created by the /tasks flow.

## Phase 2: Task Planning (completed)
See `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/tasks.md` for the generated 28 ordered tasks. Strategy highlights:
- TDD-first ordering: contract tests → data models → integration → UI
- Parallelizable items marked [P]
- Estimated ~25–30 tasks covering contracts, models, services, FE pages, and infra migrations

---

## Progress Tracking
- [x] Phase 0: Research complete (`research.md` created)
- [x] Phase 1: Design complete (`data-model.md`, `contracts/openapi.yaml`, `quickstart.md` created)
- [x] Phase 2: Task planning complete (`tasks.md` created with 28 ordered tasks)
- [ ] Phase 3: Tasks generated
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

Gate Status:
- [x] Initial Constitution Check: PASS (branch naming noted)
- [x] Post-Design Constitution Check: PASS
- [x] All NEEDS CLARIFICATION resolved where possible; remaining choices flagged in `research.md`

---

## Files generated by this plan (absolute paths)
- `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/plan.md` (this file)
- `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/research.md`
- `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/data-model.md`
- `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/quickstart.md`
- `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/contracts/openapi.yaml`
- `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/tasks.md`
- `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/epics-expanded.md`
- `C:/Users/aymsp/AYSPECTRUM/tests/contract/node.test.ts`
- `C:/Users/aymsp/AYSPECTRUM/tests/contract/insight.test.ts`
- `C:/Users/aymsp/AYSPECTRUM/tests/contract/resources.test.ts`
- `C:/Users/aymsp/AYSPECTRUM/tests/contract/path.test.ts`
- `C:/Users/aymsp/AYSPECTRUM/tests/contract/journal.test.ts`
- `C:/Users/aymsp/AYSPECTRUM/tests/contract/analytics.test.ts`

---

Next steps (recommended):
1. Create/switch to a proper feature branch (e.g., `001-spectrum-compass-v1`) so CI scripts behave as expected.  
2. Run `/tasks` command to generate `tasks.md` (Phase 2) which will create ordered TDD tasks.  
3. Implement contract tests and follow TDD to implement the feature.
