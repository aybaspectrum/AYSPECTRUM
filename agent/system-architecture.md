# Spectrum Compass: JStack System Architecture (Phase 1)

## 1. Architectural Principles

- **Service-Oriented & Decoupled:** Modular backend using JStack routers/procedures, with potential to split into microservices as you scale.
- **Asynchronous First:** Use background workers (e.g., serverless functions, queue consumers) for non-UI tasks (data ingestion, LLM prep).
- **Cloud-Native:** Deploy on Vercel/Cloudflare Workers for frontend/API, use managed DB (e.g., Neon, AWS RDS), managed vector DB (Pinecone/Weaviate), and managed queues (Cloudflare Queues, AWS SQS).
- **API-Driven:** All client/backend and inter-service comms via typed API endpoints (JStack procedures, REST/gRPC for future services).

---

## 2. Logical System Diagram

```
+----------------+      +-----------------+      +-----------------------+
|                |----->|                 |----->|                       |
|   Web Client   |      |   Next.js API   |      |   JStack AppRouter    |
| (React/Next.js)|<-----| (api/route.ts)  |<-----|  (src/server/index)   |
|                |      |                 |      |                       |
+----------------+      +-----------------+      +-----------+-----------+
                                                               |      ^
                                                               |      |
                                     +-------------------------+      |
                                     |      +-------------------------+
                                     v      |
+--------------------+   +-------------------+   +--------------------------+
|  Primary Database  |   | LLM Abstraction   |   | Spectrum Canon RAG       |
|   (PostgreSQL)     |   |   Service/API     |<--|   Service/API            |
|  (User Data, Maps) |   | (Serverless Fn)   |   |   (Serverless Fn)        |
+--------------------+   +---------+---------+   +------------+-------------+
                                   |                          |
                                   |                          v
          +------------------------+-------------------+   +--------------------+
          |                |                         |   |    Vector Database   |
          v                v                         v   | (Pinecone/Weaviate) |
+---------+------+ +-------+-------+ +---------------+   |   (The "Canon")    |
| Gemini API     | | OpenAI API    | | Anthropic API |   +--------------------+
+----------------+ +---------------+ +---------------+

// Asynchronous Data Ingestion Flow
+-----------------------+      +----------------+      +-----------------------+
| Data Ingestion        |----->|  Message Queue |----->| Data Processing       |
|   Workers (CloudFn)   |      | (Cloud Queue)  |      |   Workers (CloudFn)   |
| (Scrapers, Parsers)   |      +----------------+      | (Chunking, Embedding) |
+-----------------------+                              +-----------+-----------+
                                                                   |
                                                                   v
                                                         +--------------------+
                                                         |    Vector Database |
                                                         +--------------------+
```

---

## 3. JStack Component Mapping

### 3.1. Web Client (Next.js)
- UI/UX, state management, authentication (e.g., Clerk/Auth0).
- Calls `/api/[[...route]]/route.ts` which delegates to JStack backend.

### 3.2. API Gateway (Next.js API Route)
- `src/app/api/[[...route]]/route.ts` acts as the API entrypoint.
- Handles routing, CORS, and error handling.

### 3.3. Core API Service (JStack AppRouter)
- `src/server/index.ts` merges all routers (user, map, compass, etc.).
- Business logic, CRUD, orchestrates calls to LLM and RAG services.

### 3.4. Primary Database
- `src/server/db/schema.ts` defines schema (Drizzle ORM).
- Managed Postgres (Neon, AWS RDS, etc.).

### 3.5. LLM Abstraction Service
- Standalone serverless function (Cloudflare Worker, AWS Lambda, etc.).
- Handles all LLM API calls, retries, and normalization.
- JStack backend calls this via HTTP/gRPC.

### 3.6. Spectrum Canon RAG Service
- Standalone serverless function.
- Handles vector search, context assembly, and calls LLM Abstraction Service.
- JStack backend calls this via HTTP/gRPC.

### 3.7. Vector Database
- Managed (Pinecone, Weaviate, etc.).
- Used by RAG service for semantic search.

### 3.8. Async Data Ingestion Pipeline
- Serverless workers for scraping, parsing, chunking, embedding.
- Message queue (Cloudflare Queues, AWS SQS).
- Workers write to Vector DB.

---

## 4. Key Data Flows

- **User Map Creation:**  
  Web Client → Next.js API → JStack AppRouter → DB

- **Aha! Moment:**  
  Web Client → Next.js API → JStack AppRouter → LLM Abstraction Service → LLM API → JStack → Web Client

- **Theme Exploration:**  
  Web Client → Next.js API → JStack AppRouter → RAG Service → (Vector DB → LLM Abstraction Service) → JStack → Web Client

---

This architecture leverages JStack’s modularity, Next.js’s API routing, and cloud-native best practices for scalability and maintainability.
