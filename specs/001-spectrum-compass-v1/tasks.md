# Tasks: Spectrum7. [x] Implement node.create JStack procedure with sanitization (isomorphic-dompurify)
8. [x] Implement insight.synthesizeTheme JStack procedure (LLM adapter stub)
9. [x] Implement resources.fetchForTheme JStack procedure (RAG adapter stub)
10. [x] Implement path.create JStack procedure
11. [x] Implement path.complete JStack procedure
12. [x] Implement journal.createEncrypted JStack procedure (encrypt before DB)
13. [x] Implement analytics.track JStack procedures v1.0

**Branch**: BoilerPlatev1 | **Date**: 2025-09-08 | **Spec**: C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/spec.md

## Task Generation Strategy
- TDD-first ordering: Contract tests → Data models → Services → UI → Integration tests
- Parallelizable items marked [P]
- Estimated 28 tasks covering contracts, models, procedures, FE, infra, and QA

## Ordered Tasks

1. [x] Create Drizzle migrations for nodes table (id, text, type, createdAt, sessionId, userId)
2. [x] Create Drizzle migrations for insights table (id, text, nodesSnapshot, createdAt, source)
3. [x] Create Drizzle migrations for resources table (id, title, summary, url, source)
4. [x] Create Drizzle migrations for paths table (id, nodeId, stepText, createdAt, userId)
5. [x] Create Drizzle migrations for journals table (id, pathId, summaryEncrypted, takeawayEncrypted, createdAt, userId)
6. [x] Create Drizzle migrations for analytics table (id, event, payload, createdAt)
7. [P] Implement node.create JStack procedure with sanitization (isomorphic-dompurify)
8. [P] Implement insight.synthesizeTheme JStack procedure (LLM adapter stub)
9. [P] Implement resources.fetchForTheme JStack procedure (RAG stub)
10. [P] Implement path.create JStack procedure
11. [P] Implement path.complete JStack procedure
12. [P] Implement journal.createEncrypted JStack procedure (encrypt before DB)
13. [P] Implement analytics.track JStack procedure
14. [P] FE: Build landing page with auto-focused text input (/ page.tsx)
15. [P] FE: Implement guided prompt manager (4-step sequence)
16. [x] FE: Build canvas UI with node visual types (React Flow implemented)
17. [P] FE: Add "Find the connections" button and insight display
18. [P] FE: Add "Explore this Theme" modal with resource list (up to 10, safe links)
19. [P] FE: Add Path creation from node (first step input)
20. [P] FE: Add step completion flow with journal modal
21. [P] FE: Implement sessionId cookie for anonymous users
22. [P] Infra: Add LLM adapter service (Node.js, call external API)
23. [P] Infra: Add RAG service stub (Pinecone/Weaviate integration)
24. [P] QA: Add unit tests for sanitization in procedures
25. [P] QA: Add integration test for onboarding flow
26. [P] QA: Add integration test for insight synthesis
27. [P] QA: Add integration test for explore and path creation
28. [P] QA: Add performance test for FCP < 2s

## Task Dependencies
- Migrations (1-6) must complete before procedures (7-13)
- Procedures (7-13) must complete before FE components (14-21)
- Infra (22-23) can run in parallel with procedures
- QA (24-28) after implementation

## Progress Tracking
- [x] Contract tests created (stubs in tests/contract/)
- [x] Migrations implemented
- [x] Procedures implemented
- [ ] FE components implemented
- [ ] Infra integrated
- [ ] QA tests passing

---
*Generated from Phase 1 outputs (data-model.md, contracts/openapi.yaml, quickstart.md)*
