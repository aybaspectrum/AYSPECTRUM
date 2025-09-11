# Data Model — ThinkOS Onboarding (Spec 002)

[NEEDS CLARIFICATION: Confirm which entities persist pre-auth]

## Entities

### session (ephemeral)
- id
- createdAt
- lastActiveAt
- state (in_progress | complete | discarded)
- accepted (boolean)

### promptInput
- id
- sessionId
- stageKey (intent|friction|desired_change|leverage|commitment?) [NEEDS CLARIFICATION]
- text
- createdAt

### microInsight
- id
- sessionId
- stageKey
- text
- method (heuristic | ai | hybrid)
- generatedAt
- latencyMs

### synthesis
- id
- sessionId
- theme
- tensions[] (array of short strings)
- leveragePoint
- suggestedFirstPath
- reflectionFrame
- createdAt
- qualityScore? [NEEDS CLARIFICATION]

### handoff
- id
- sessionId
- payload (subset: theme, tensions[], leveragePoint, suggestedFirstPath)
- createdAt

## Relationships
- session 1 - n promptInput
- session 1 - n microInsight (one per promptInput typically)
- session 1 - 1 synthesis (optional until generated)
- session 1 - 1 handoff (created only if accepted)

## Notes
- Consider collapsing microInsight into promptInput if method simple (denormalization) [NEEDS DECISION]
- Pre-auth persistence strategy will determine if these tables exist server-side before acceptance.

