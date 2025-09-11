## Implementation Plan: ThinkOS Onboarding (Spec 002)

**Branch**: `spec/thinkos-onboarding-experience` | **Date**: 2025-09-10 | **Spec**: `C:/Users/aymsp/AYSPECTRUM/specs/002-thinkos-onboarding/spec.md`
**Input**: Feature specification draft at path above.

## Scope Confirmation
Implements ONLY onboarding flow MVP as defined (dual-pane UI, staged prompts, micro-insights, synthesis, handoff). Excludes auth implementation, full workspace surfaces, collaboration, advanced analytics.

## Assumptions (Pending Resolution)
- Hybrid micro-insight generation adopted (heuristic immediate, optional async AI embellishment) [NEEDS DECISION]
- Route path will be `/onboarding` to preserve root for marketing / future landing [NEEDS DECISION]
- Ephemeral storage via edge KV (7d TTL) with purge on discard [NEEDS DECISION]
- No raw text in analytics events (length + stage only) [NEEDS DECISION]

## Phase Outline
1. Phase 0: Clarification & Research (complete -> `research.md`)
2. Phase 1: Data & Contracts draft
3. Phase 2: Task breakdown & ordering
4. Phase 3: Implementation (TDD guided by contract tests)
5. Phase 4: Validation & refinement

## Deliverables (Planned)
- `data-model.md` (drafted)
- `contracts/openapi.yaml` (placeholder added)
- `quickstart.md` (developer usage overview)
- `tasks.md` (ordered task list)

## Risks & Mitigations (Implementation Focus)
- Latency: fallback heuristics; staging queue for AI.
- Consistency: enforce stageKey enum centrally.
- Privacy: client-side redaction before logging.

## Constitution Alignment Snapshot
- Simplicity: Single feature slice. OK.
- TDD: Contract tests first for session/input/synthesis.
- Privacy: Minimal retention pre-auth (pending decision).

## Next Immediate Actions
1. Populate `contracts/openapi.yaml` skeleton with endpoints & TBD markers.
2. Write `quickstart.md` describing dev spin-up & local testing of onboarding endpoints.
3. Generate `tasks.md` with ~20 tasks (grouped research, contracts, data, UI, integration, polish).

## Out of Scope Enforcement
If tasks attempt to add auth, multi-user collaboration, or post-onboarding surfaces, they should be flagged & deferred.

