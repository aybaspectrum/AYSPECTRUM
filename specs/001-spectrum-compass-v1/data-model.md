# Data Model — Spectrum Compass v1.0

Entities (high-level)

- nodes
  - id: string (uuid)
  - text: string (sanitized)
  - type: enum (prompt|user|insight|resource)
  - createdAt: timestamp
  - sessionId: string|null
  - userId: string|null

- insights
  - id: string
  - text: string (sanitized)
  - nodesSnapshot: json (array of node ids and texts)
  - createdAt: timestamp
  - source: enum (llm|rag|hybrid)

- resources
  - id: string
  - title: string
  - summary: string
  - url: string (validated)
  - source: string

- paths
  - id: string
  - nodeId: string
  - stepText: string
  - createdAt: timestamp
  - userId: string|null

- journals
  - id: string
  - pathId: string
  - summaryEncrypted: text
  - takeawayEncrypted: text
  - createdAt: timestamp
  - userId: string|null

- analytics
  - id: string
  - event: string
  - payload: json
  - createdAt: timestamp

Validation rules
- text fields: non-empty, max 1000 chars for node text
- urls: must be http(s) and normalized
- resources list: max 10 per explore request

Notes on persistence
- Use Drizzle ORM migrations to create tables. Use JSONB for nodesSnapshot and analytics payload for flexibility.
