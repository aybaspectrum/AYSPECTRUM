# Phase 0 — Research: Spectrum Compass v1.0

## Decisions & Rationale

1. LLM Worker Platform
   - Decision: Use a small Node.js LLM adapter service inside the existing Next.js backend (keep stack in TypeScript).  
   - Rationale: Repository already contains Next.js + JStack procedures in TypeScript; adding Python increases operational surface. Node adapters can call external model APIs or local inference services.  
   - Alternatives considered: Python + LangChain for richer RAG capabilities. Rejected for MVP due to added infra and context switching cost. Marked as future upgrade path.

2. Vector DB
   - Decision: Start with Pinecone or a managed Weaviate (team choice).  
   - Rationale: Managed vector DB reduces operational burden; Pinecone SDK in JS available. If budget constraints, begin with a lightweight in-repo FAISS-like fallback for dev only.  
   - TODO: Confirm provider (Pinecone vs Weaviate) before implementing ingestion workers.

3. Sanitization
   - Decision: Use `isomorphic-dompurify` server-side in the JStack procedures and enforce schema validation on inputs.  
   - Rationale: Centralizes sanitization and matches FE DOMPurify behavior.

4. Encryption for journals
   - Decision: Encrypt client-side using Web Crypto (optional) and re-encrypt server-side if needed. Start with server-side encryption using a KMS-backed key (NEEDS infra).  
   - Rationale: Simpler start to ensure encrypted at rest; client-side encryption can be added later.

5. RAG Source Corpus
   - Decision: Seed indexed corpus with `spec-kit/agent` and `templates/` plus curated public resources.  
   - Rationale: PRD calls for Canon/curated resources; these repo sections are accessible immediately.

6. Session handling (unauthenticated users)
   - Decision: Generate a sessionId cookie for anonymous sessions, persist nodes with sessionId.  
   - Rationale: Aligns with PRD: no auth for initial flow, but persistence required.

## Remaining Clarifications / Action Items
- Confirm vector DB provider (Pinecone vs Weaviate) — TODO for infra decision.  
- Decide whether to put LLM/RAG in a separate service (Python) or keep in Node — chosen Node for MVP but revisit.  
- KMS choice for journal encryption — TODO.

## Research artifacts referenced
- Repo: Next.js app in `src/app/`, JStack backend in `src/server/` (existing code).  
- Spec: `C:/Users/aymsp/AYSPECTRUM/specs/001-spectrum-compass-v1/spec.md`.
