## Spec 002 — ThinkOS Onboarding Experience

### Summary
- Introduce an emotionally resonant, dual-pane onboarding experience that pairs a dynamic brand narrative (left) with progressive, insight-capturing prompts (right).
- Core value: transform a new visitor's vague intent into a structured mental model (nodes, insights, pathways) while generating a first meaningful artifact they feel ownership over.
- Emphasis on psychological momentum: each micro-input produces immediate reflective feedback ("what this says about your pattern / focus / tension") to build trust and curiosity.

### Scope (MVP)
- Dual-surface onboarding screen with: Left = evolving narrative panel (brand story fragments unlocking), Right = sequential prompt flow (3–5 stages) capturing: intent, current friction, desired change, personal leverage.
- Real-time micro-insight after each submission (textual reflection derived from user input).[NEEDS CLARIFICATION: Are insights AI-generated, templated heuristics, or rule-based?]
- Synthesis step producing a "Starter Cognitive Map" summary: core theme, tensions, leverage point, first pathway suggestion.
- Option to accept & continue into Workspace surfaces (Canvas, Compass, Guild, Canon, Reflection loop) with a continuity handoff object.
- Session persists ephemeral state until user either converts (account creation) or discards.
- Lightweight privacy notice surfaced before synthesis.[NEEDS CLARIFICATION: Data retention policy / user consent mechanics not specified]

### Out of scope (v1 exclusions)
- Full multi-surface navigation UI (only handoff trigger shown).
- Account creation / social auth flows (deferred trigger after synthesis).[NEEDS CLARIFICATION: When exactly to introduce auth gate?]
- Rich visual canvas rendering (post-onboarding experience).
- Team / collaborative onboarding.
- Advanced analytics segmentation beyond basic event logging.

### Acceptance criteria
- User can complete onboarding flow (all prompts + synthesis) in <= 2 minutes median.[NEEDS CLARIFICATION: Target user typing speed & baseline?]
- 90% of users receive a synthesis without error.[NEEDS CLARIFICATION: Error budget definition]
- Each prompt submission yields a visible micro-insight within 1.5s (p75) from submit.
- If synthesis fails, user sees a graceful fallback summary and retry option.
- Handoff object includes: theme, tensions[], leveragePoint, suggestedFirstPath, rawInputs[], timestamp.
- User can discard session at any point (clears ephemeral data locally).[NEEDS CLARIFICATION: Is server persistence prior to account creation allowed?]
- All textual reflections free of personally identifiable echoing beyond user's original text (no hallucinated identity claims).

### User flows
1. Arrival & Orientation
   - User lands on onboarding entry (root or /onboarding?).[NEEDS CLARIFICATION: Route path]
   - Left panel animates a short brand positioning fragment.
   - Right panel shows Stage 1 prompt (Intent) with a single focused input.

2. Progressive Capture
   - Upon submitting Stage 1, system stores input and emits micro-insight (e.g., "You're optimizing for clarity around transitional focus").
   - Narrative panel advances (adds a fragment contextualizing their journey). 
   - Stage 2 prompt appears (Friction). Process repeats through Stage 3 (Desired Change) and Stage 4 (Leverage / Assets). Optional Stage 5 (Commitment trigger).[NEEDS CLARIFICATION: Exact number & wording of stages]

3. Synthesis
   - After final prompt, user clicks "Generate My Map Seed".
   - System aggregates inputs → produces structured synthesis object (theme, tensions, leveragePoint, firstPath suggestion, reflection frame).
   - Display result with option: (a) Accept & Continue, (b) Refine (edit prior inputs), (c) Discard.

4. Handoff
   - On Accept: create ephemeral handoff object accessible to first Workspace surface (e.g., Canvas) to pre-seed nodes and suggested path.
   - Offer optional account creation upsell.[NEEDS CLARIFICATION: Timing & incentive copy]

5. Exit / Abort
   - If user discards or closes: ephemeral data purged; minimal analytics event logged (no raw text if privacy requirements restrict).[NEEDS CLARIFICATION: Are raw inputs allowed in analytics?]

### Data model (high-level / conceptual)
- session: id, createdAt, lastActiveAt, state (in_progress|complete|discarded)
- promptInputs: sessionId, stageKey, text, createdAt
- microInsights: sessionId, stageKey, text, generatedAt, method (ai|template|rule)[NEEDS CLARIFICATION: generation strategy]
- synthesis: sessionId, theme, tensions[], leveragePoint, suggestedFirstPath, createdAt, qualitySignals? [NEEDS CLARIFICATION: quality heuristics?]
- handoff: sessionId, payload (subset of synthesis + normalized nodes[])

### API surfaces (conceptual)
- POST /onboarding/session.start → returns sessionId
- POST /onboarding/input.submit { sessionId, stageKey, text } → returns microInsight
- POST /onboarding/synthesis.generate { sessionId } → returns synthesis object or error
- POST /onboarding/session.discard { sessionId }
- GET  /onboarding/handoff { sessionId } → returns handoff object if accepted
[NEEDS CLARIFICATION: Auth model (public vs tokenized ephemeral)?]

### Security & privacy
- Inputs treated as potentially sensitive; avoid storing until acceptance OR store transiently with TTL.[NEEDS CLARIFICATION: Storage strategy]
- No PII enrichment or external sharing.
- If AI used, prompt templates must guard against injection & data leakage.[NEEDS CLARIFICATION: External model vs local abstraction]
- Provide inline micro-copy about temporary storage & deletion path.

### Analytics (minimum)
- onboarding.session.started
- onboarding.input.submitted (stageKey, length, latency bucket)[NEEDS CLARIFICATION: Include raw?]
- onboarding.microInsight.generated (method)
- onboarding.synthesis.requested
- onboarding.synthesis.completed (latency, success|failure)
- onboarding.session.discarded (stageReached)
- onboarding.handoff.accepted

### Non-functional (targets)
- p75 microInsight latency < 1.5s; p95 < 2.5s
- Synthesis availability 99% during peak hours.[NEEDS CLARIFICATION: Peak hours definition]
- System supports concurrent ephemeral sessions: baseline 500 active.[NEEDS CLARIFICATION: Scalability expectations]
- All user-facing text under 9th grade readability for clarity.

### Risks & mitigations
- Over-personalization risk → Constrain micro-insight tone to reflective, not prescriptive.
- Latency spikes in AI generation → Fallback to heuristic templates if > timeout threshold.[NEEDS CLARIFICATION: Timeout value]
- User overwhelm from too many narrative fragments → Progressive disclosure with max fragment count per stage.[NEEDS CLARIFICATION: Fragment pacing]
- Privacy trust gap → Explicit ephemeral data banner + discard control always visible.

### Open Questions (consolidated)
- AI vs heuristic generation path for micro-insights?
- Number & exact wording of stages?
- Route path and entry trigger?
- Data retention & deletion timing before acceptance?
- Auth introduction timing & incentive?
- Are raw inputs allowed in analytics events?
- Quality heuristics for synthesis scoring?
- Ephemeral storage medium (in-memory, edge KV, session cookie)?
- Peak hours definition for availability target?
- Timeout threshold for generation fallback?
- Narrative fragment pacing rules?

### Engineering tasks (initial draft — will be removed in final spec if violating no-implementation guideline)
[NEEDS CLARIFICATION: Whether task scaffolding belongs at spec stage per template constraints]
- (Placeholder) This section may be stripped to align with guideline.

### Owner & branch
- Suggested branch: spec/thinkos-onboarding-experience
- Suggested commit message: feat(spec): add ThinkOS Onboarding Experience specification draft

