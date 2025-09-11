# Research Log — ThinkOS Onboarding (Spec 002)

## Purpose
Capture clarifications, alternative approaches, and decisions for ambiguous areas in `spec.md`.

## Open Questions (from spec) & Exploration
1. Micro-insight generation strategy (AI vs heuristic vs hybrid)
   - Options:
     a. Pure heuristic templates (fast, predictable, low depth)
     b. AI (LLM) generation (higher contextual resonance, latency risk)
     c. Hybrid: heuristic first, escalate to AI for synthesis or when input length > threshold
   - Risks: Latency, prompt injection, tone drift.
   - Pending Decision: [NEEDS DECISION]

2. Number & wording of stages
   - Candidate stages (4 core + optional): Intent, Friction, Desired Change, Leverage, (Optional) Commitment.
   - Need exact wording & micro-copy tone.
   - Pending Decision: [NEEDS DECISION]

3. Route path & entry trigger
   - Option A: `/` root becomes onboarding (splash integrated)
   - Option B: `/onboarding` dedicated route
   - Consider SEO / sharing vs funnel clarity.
   - Pending Decision: [NEEDS DECISION]

4. Data retention & deletion timing
   - Store nothing server-side until acceptance vs ephemeral KV with TTL (e.g., 2h) for resilience.
   - Privacy posture influences analytics depth.
   - Pending Decision: [NEEDS DECISION]

5. Auth timing & incentive
   - After synthesis acceptance vs after initial micro-insight.
   - Incentive copy: "Save your cognitive map seed" or similar.
   - Pending Decision: [NEEDS DECISION]

6. Raw inputs in analytics
   - Strong privacy stance suggests NO, only derived metrics (length, stage index).
   - Pending Decision: [NEEDS DECISION]

7. Synthesis quality heuristics
   - Potential signals: coverage of all inputs, lexical diversity, tension articulation presence.
   - Could compute simple scores for internal logging only.
   - Pending Decision: [NEEDS DECISION]

8. Ephemeral storage medium
   - In-memory (fast, not durable), edge KV (global, slight latency), signed client blob (no server persistence until accept).
   - Pending Decision: [NEEDS DECISION]

9. Peak hours definition
   - Placeholder: 14:00–02:00 UTC (US/EU overlap) vs dynamic.
   - Pending Decision: [NEEDS DECISION]

10. Generation timeout thresholds
    - Micro-insight target: 1200ms soft, fallback at 1500ms.
    - Synthesis target: 2500ms soft, fallback at 3500ms.
    - Pending Decision: [NEEDS DECISION]

11. Narrative fragment pacing
    - One fragment per stage + optional intro/outro (max 6).
    - Pending Decision: [NEEDS DECISION]

## Alternatives Considered
- Skip micro-insights entirely (reduces engagement) — Rejected.
- Single long form instead of staged prompts (higher cognitive load) — Rejected.
- Force auth before synthesis (friction before value) — Rejected for MVP.

## Decision Log
(Empty — populate as decisions are made)

## Risks (Updated)
- Overfitting AI tone — mitigate with style guardrails & fallback heuristics.
- Latency at scale — implement hybrid with heuristic immediate + async AI enhancement.
- Privacy perception — explicit ephemeral guarantee + manual discard CTA.

## Next Research Actions
- Draft micro-copy variants for each stage.
- Define scoring rubric for synthesis quality (if adopted).
- Draft privacy + consent inline text.

