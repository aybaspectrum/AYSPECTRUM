## Implementation Plan: ThinkOS Onboarding (Spec 002)

**Branch**: `spec/thinkos-onboarding-experience` | **Date**: 2025-09-12 | **Spec**: `C:/Users/aymsp/AYSPECTRUM/specs/002-thinkos-onboarding/spec.md`
**Input**: Feature specification draft at path above.
**Updated**: Aceternity UI implementation approach adopted.

## Scope Confirmation
Implements ONLY onboarding flow MVP as defined (dual-pane UI, staged prompts, micro-insights, synthesis, handoff). Excludes auth implementation, full workspace surfaces, collaboration, advanced analytics.

## Assumptions (Pending Resolution)
- Hybrid micro-insight generation adopted (heuristic immediate, optional async AI embellishment) [NEEDS DECISION]
- Route path will be `/onboarding` to preserve root for marketing / future landing [IMPLEMENTED]
- Ephemeral storage via edge KV (7d TTL) with purge on discard [NEEDS DECISION]
- No raw text in analytics events (length + stage only) [NEEDS DECISION]

## Frontend Implementation Strategy (UPDATED)
**Aceternity UI Approach Adopted:**
- **Left Pane**: SparklesCore constellation background + TracingBeam progress + narrative text
- **Right Pane**: PlaceholdersAndVanishInput for rotating prompts + TextGenerateEffect for insight reveals
- **Animations**: Framer Motion transitions between stages + shimmer/aurora effects
- **Theme**: Cyberpunk aesthetic with cyan/purple/pink gradients matching existing brand

## Phase Status
1. ✅ Phase 0: Clarification & Research (complete -> `research.md`)
2. ✅ Phase 1: Data & Contracts draft + Aceternity UI setup
3. 🔄 Phase 2: Task breakdown & ordering (in progress)
4. ⏳ Phase 3: Implementation (TDD guided by contract tests)
5. ⏳ Phase 4: Validation & refinement

## Technical Implementation Details
**Frontend Stack:**
- **Base**: Next.js 14 App Router + TypeScript + Tailwind CSS
- **UI Library**: Aceternity UI components (installed + configured)
- **Animations**: Framer Motion (shimmer, move, aurora, spotlight effects)
- **Components Created**:
  - `SparklesCore` - Particle constellation background
  - `TextGenerateEffect` - Animated insight text reveals
  - `PlaceholdersAndVanishInput` - Rotating placeholder input with submit animations
  - `TracingBeam` - Progress indicator with neon glow effects
- **Page**: `/onboarding` - Dual-pane layout with 4-stage flow

**Staged Onboarding Flow (IMPLEMENTED):**
1. **Intent** - "What brings you clarity?" (4 rotating placeholders)
2. **Friction** - "What creates tension?" (tension-focused prompts)
3. **Desired Change** - "What would shift feel like?" (vision-oriented)
4. **Leverage** - "What strengths do you bring?" (asset-focused)
5. **Synthesis** - Aggregated cognitive map seed display

## Deliverables (Updated Status)
- ✅ `data-model.md` (drafted)
- ✅ `contracts/openapi.yaml` (skeleton with TBD markers)
- ⏳ `quickstart.md` (developer usage overview) - NEEDS UPDATE
- ✅ `tasks.md` (ordered task list) - NEEDS ACETERNITY UPDATES
- ✅ **Aceternity UI Components** (4 core components implemented)
- ✅ **Onboarding Page** (/onboarding route with full staged flow)
- ✅ **Tailwind Config** (Aceternity animations + utilities added)

## Risks & Mitigations (Implementation Focus)
- Latency: fallback heuristics; staging queue for AI.
- Consistency: enforce stageKey enum centrally. ✅ IMPLEMENTED
- Privacy: client-side redaction before logging.
- **Animation Performance**: Aceternity effects + particles - monitor on slower devices.
- **Accessibility**: Ensure keyboard navigation + screen reader support for animated components.

## Constitution Alignment Snapshot
- Simplicity: Single feature slice with focused Aceternity UI. OK.
- TDD: Contract tests first for session/input/synthesis.
- Privacy: Minimal retention pre-auth (pending decision).
- **Design Quality**: Aceternity provides professional, animated UX matching brand aesthetic.

## Next Immediate Actions (UPDATED)
1. ✅ Install & configure Aceternity UI with Tailwind
2. ✅ Create core Aceternity components (SparklesCore, TextGenerateEffect, etc.)
3. ✅ Scaffold `/onboarding` page with dual-pane animated layout
4. ⏳ Update `quickstart.md` with Aceternity component usage examples
5. ⏳ Refine `tasks.md` to include Aceternity-specific implementation steps
6. ⏳ Add backend API endpoints for session/insight/synthesis
7. ⏳ Integrate real micro-insight generation (hybrid approach)
8. ⏳ Add analytics event tracking

## Out of Scope Enforcement
If tasks attempt to add auth, multi-user collaboration, or post-onboarding surfaces, they should be flagged & deferred.

## Aceternity Component Architecture
```
/onboarding
├── SparklesCore (constellation background)
├── Left Pane
│   ├── TracingBeam (progress indicator) 
│   ├── Narrative text (stage-specific)
│   └── Previous insights (TextGenerateEffect)
└── Right Pane
    ├── PlaceholdersAndVanishInput (stage prompts)
    ├── TextGenerateEffect (micro-insights)
    └── Synthesis display (final stage)
```

**Performance Considerations:**
- SparklesCore particle density: 800 (optimized for 60fps)
- Animation timing functions: cubic-bezier for smooth easing
- Lazy loading for heavy animations outside viewport

