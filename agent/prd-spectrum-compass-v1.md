# Spectrum Compass v1.0 — Product Requirements & Engineering Stories

## Version: 1.0
**Author:** CPO  
**Status:** Ready for Engineering Execution  
**Product:** The Spectrum Compass (Phase 1 MVP - Web Application)

---

## 1. Introduction & Strategic Context
This document provides the detailed requirements for the initial release of The Spectrum Compass. Its purpose is to translate the vision articulated in the Spectrum Genesis Document into a set of specific, testable, and achievable engineering tasks.

The singular goal of v1.0 is to deliver a "magical" experience that validates our core hypothesis: that we can solve a user's Navigational Paralysis by guiding them through a loop of Confusion → Creation → Insight → Action.

---

## 2. Target Persona: "Alex" (The Lost but Ambitious)
**Core Need:** A tool that reduces noise, provides personal clarity, and helps them build momentum through small, tangible actions. All requirements must be measured against their ability to serve this need.

---

## 3. Detailed Feature Breakdown by Epic

### Epic 1: The First Five Minutes — Onboarding & The "Aha!" Moment

#### Story 1.1: Minimalist Landing & First Node Creation
- As a first-time, unauthenticated user, when I visit `/`, I see:
  - H1: "Start Your Map"
  - H2: "Begin with something you're good at."
  - A single, auto-focused text input.
- When I submit text (Enter/click), a node appears on a canvas, input clears and re-focuses.
- **Tech:** Next.js page at `/`, React state for node list, Canvas area (SVG/HTML/CSS), JStack publicProcedure for node creation (sanitization with DOMPurify on backend)
- **Acceptance:** FCP < 2s, No login required, Input sanitized before storage/render

#### Story 1.2: Guided Node Sequence (Scaffolding)
- After first node, H2 updates to next prompt in sequence:
  1. "Begin with something you're good at."
  2. "Great. Now, what's something you're curious about?"
  3. "And what's a core value you hold?"
  4. "Finally, add a passion or hobby."
- Each node type is visually distinct (color/badge).
- After last prompt, prompt fades out, only canvas remains.
- **Tech:** React state for prompt sequence, Node type/color mapping, JStack backend: node type field, input sanitization

#### Story 1.3: Insight Statement Generation ("Aha!" Moment)
- After 4 nodes, "Find the connections" button appears.
- On click: show loading, call JStack procedure → LLM Abstraction Service (`/api/llm/synthesize_theme`).
- On success: show Insight Statement (styled, prominent).
- On error: show graceful error message.
- "Report bad result" icon logs nodes + statement to analytics table.
- **Tech:** JStack procedure for insight generation (calls LLM abstraction service), Output sanitization before render, Analytics table for bad results

---

### Epic 2: The Journey — Exploration & Action

#### Story 2.1: Explore Theme (Curated Resource List)
- After Insight Statement, "Explore this Theme" button.
- On click: modal/view with up to 10 resources (Title, Summary, Source Link).
- JStack procedure calls Spectrum Canon RAG Service (vector search, LLM summarization).
- All links open in new tab, rel="noopener noreferrer".
- **Tech:** JStack procedure for resource fetch, Modal/list UI, Output sanitization

#### Story 2.2: Path Creation — First Step Philosophy
- When user starts a new Path (from a goal node), show input:
  - Label: "What is the very first, smallest step you could take to begin?"
  - No templates/suggestions.
- On submit: save step to DB, show in UI.
- **Tech:** JStack procedure for path/step creation, Input sanitization

#### Story 2.3: Step Completion & Reflective Journal
- On marking a step complete, show modal:
  - "What was a key takeaway?" (multiline)
  - "In 3 sentences, summarize what you did." (multiline)
- On save: store to Journals table (encrypted at rest, access control by user_id).
- Option to skip (marks complete, no journal).
- **Tech:** JStack procedure for journal entry (encryption, access control), Modal UI, Step state update in UI

---

## Security & Quality Stories
- All user input/output sanitized (DOMPurify or similar).
- Journals table: encrypt content/summary columns at rest.
- All API endpoints enforce user_id access control.
- All outbound links use rel="noopener noreferrer".
- Prompt injection defense in LLM prompt templates.

---

## Engineering Tasks (JStack/Next.js)
1. Scaffold `/` page with onboarding UI and canvas.
2. Implement node creation flow (frontend + JStack backend, sanitization).
3. Implement guided prompt sequence and node type coloring.
4. Add "Find the connections" button, loading state, and insight API integration.
5. Implement error handling and analytics logging for bad insights.
6. Build "Explore this Theme" modal, resource fetch API, and secure link rendering.
7. Implement Path creation UI and backend.
8. Implement step completion modal, journal entry storage (with encryption), and skip logic.
9. Enforce all security requirements in backend procedures.
10. Write tests for all critical flows and security features.

---

This document is the engineering source of truth for Spectrum Compass v1.0. All features and tasks should be tracked and updated here as the product evolves.
