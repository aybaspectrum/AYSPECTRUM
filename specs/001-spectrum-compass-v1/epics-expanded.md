# Expanded Epics: Spectrum Compass v1.0

**Branch**: BoilerPlatev1 | **Date**: 2025-09-08 | **Spec**: C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/spec.md

## Epic 1: Onboarding Flow

### ID: EPIC-001-ONBOARDING
### Story: As a new user, I want to start with guided prompts to create my first nodes so I can begin mapping my thoughts without friction.

### Acceptance Criteria:
- Landing page loads in <2s with auto-focused text input
- User sees 4 sequential prompts guiding node creation
- Each prompt creates a sanitized node in the database
- After 4 nodes, "Find the connections" button appears
- Session ID generated for anonymous users
- No authentication required for initial flow

### Tech Notes:
- Frontend: React state management for prompt sequence
- Backend: JStack procedure `node.create` with isomorphic-dompurify
- Database: Store nodes with sessionId, nullable userId
- Performance: FCP <2s target, lazy load canvas components

---

## Epic 2: Insight Synthesis

### ID: EPIC-002-INSIGHT
### Story: As a user with nodes, I want to synthesize an insight from my inputs so I can discover connections and gain clarity.

### Acceptance Criteria:
- Clicking "Find the connections" calls LLM synthesis
- Returns one-sentence insight statement
- Insight stored with nodes snapshot for reproducibility
- Error handling shows user-friendly message
- Analytics track synthesis events
- Insight text sanitized before display

### Tech Notes:
- LLM: Node.js adapter calling external API (OpenAI/LangChain)
- Backend: JStack procedure `insight.synthesizeTheme`
- Database: Store insight with JSONB nodesSnapshot
- Error handling: Graceful degradation, log errors
- Security: Prompt injection defenses in LLM templates

---

## Epic 3: Theme Exploration

### ID: EPIC-003-EXPLORATION
### Story: As a user with an insight, I want to explore related resources so I can deepen my understanding.

### Acceptance Criteria:
- "Explore this Theme" opens modal with curated list
- Returns max 10 resources with title, summary, safe links
- Links open in new tab with rel="noopener noreferrer"
- Resources cited from RAG service
- Modal dismissible, no forced navigation

### Tech Notes:
- RAG: Vector search against indexed corpus (spec-kit + curated)
- Backend: JStack procedure `resources.fetchForTheme`
- Frontend: Modal component with resource cards
- Security: All URLs validated, external links secured
- Performance: Async loading with loading indicator

---

## Epic 4: Path Creation

### ID: EPIC-004-PATH
### Story: As a user, I want to create a first step from any node so I can turn insights into action.

### Acceptance Criteria:
- Path creation from node context menu or button
- One-liner step text input
- Step persisted with nodeId reference
- Path marked as active/completable
- No complex planning templates

### Tech Notes:
- Frontend: Simple form modal for step input
- Backend: JStack procedure `path.create`
- Database: Store path with nodeId, stepText
- UX: Empower agency, shrink task size
- Future: Link to journal completion flow

---

## Epic 5: Reflection & Journaling

### ID: EPIC-005-REFLECTION
### Story: As a user completing a path, I want to journal my reflections so I can capture learning and growth.

### Acceptance Criteria:
- Path completion triggers journal modal
- Optional summary and takeaway inputs
- Content encrypted before database storage
- Journal associated with completed path
- Skip option available (no forced journaling)

### Tech Notes:
- Frontend: Journal modal after path completion
- Backend: JStack procedure `journal.createEncrypted`
- Encryption: Client-side Web Crypto + server-side KMS
- Database: Store encrypted fields as text
- Privacy: End-to-end encryption, userId nullable

---

## Epic 6: Analytics & Feedback

### ID: EPIC-006-ANALYTICS
### Story: As the system, I want to track user interactions so I can improve the experience and detect issues.

### Acceptance Criteria:
- All major actions emit analytics events
- "Report bad result" button tracks with context
- Events stored with JSON payload
- No PII in analytics data
- Events used for error detection and UX improvements

### Tech Notes:
- Frontend: Analytics calls on key interactions
- Backend: JStack procedure `analytics.track`
- Database: JSONB payload for flexible event data
- Privacy: Session-based, no user identification
- Monitoring: Aggregate events for insights

---

## Implementation Dependencies

| Epic | Depends On | Blocks |
|------|------------|--------|
| EPIC-001 | None | EPIC-002 |
| EPIC-002 | EPIC-001 | EPIC-003, EPIC-004 |
| EPIC-003 | EPIC-002 | None |
| EPIC-004 | EPIC-001 | EPIC-005 |
| EPIC-005 | EPIC-004 | None |
| EPIC-006 | All | None |

## Risk Mitigation

| Risk | Epic | Mitigation |
|------|------|------------|
| LLM generic outputs | EPIC-002 | Human validation, report bad result flow |
| Low-quality resources | EPIC-003 | Curated corpus, user feedback loop |
| Users want complex plans | EPIC-004 | Keep simple, validate with analytics |
| Journaling feels like chore | EPIC-005 | Make optional, positive framing |
| Privacy concerns | EPIC-005, EPIC-006 | Encryption, minimal data collection |

---
*Expanded from PRD epics for engineering implementation*
