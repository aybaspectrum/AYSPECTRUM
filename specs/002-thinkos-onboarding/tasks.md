# Tasks — ThinkOS Onboarding (Spec 002)

[NOTE] All tasks avoid implementation detail beyond necessity for planning; refine once open questions resolved.

## Legend
- [P] Parallelizable
- [R] Research / decision
- [G] Gate / quality

## Task List (Initial Draft)
1. Consolidate & decide on open questions (micro-insight method, route, retention, auth timing) [R]
2. Finalize stage enumeration & wording (Intent, Friction, Desired Change, Leverage, Commitment?) [R]
3. Update `spec.md` removing resolved [NEEDS CLARIFICATION] markers (pass 1) [G]
4. Draft `contracts/openapi.yaml` with endpoints & TBD markers
5. Define JSON schemas for request/response (session.start, input.submit, synthesis.generate)
6. Add error taxonomy (codes & user-safe messages) to contracts
7. Finalize data model (decide on microInsight table vs inline) & update `data-model.md`
8. Decide ephemeral storage strategy & document in research log [R]
9. Add synthesis quality heuristic definition (if adopted) [R]
10. Write quickstart flow examples (cURL / test invocations)
11. Create contract test stubs for each endpoint (session, input, synthesis, discard, handoff)
12. Add analytics event schema draft (list properties) to spec appendix
13. Define latency budgets & fallback timeouts concretely
14. Decide privacy logging redactions & document
15. Review spec for implementation leakage and prune
16. Gate review: remove residual [NEEDS CLARIFICATION] markers (pass 2) [G]
17. Generate final acceptance scenarios expansions (edge cases)
18. Prepare UI wireframe description (dual-pane behavior) textual only
19. Accessibility considerations list (keyboard flow, announcements)
20. Final sign-off & freeze spec

## Exit Criteria
- All tasks 1–20 complete
- `spec.md` free of [NEEDS CLARIFICATION]
- Contracts + data model stable
- Quickstart actionable

