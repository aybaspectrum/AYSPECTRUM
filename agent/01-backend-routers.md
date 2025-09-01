# Step 1: Migrate Backend API Routers & Procedures

## Goal
Recreate all tRPC routers as JStack routers in `src/server/routers/`.

## Instructions
1. For each file in `AYAIbackup/src/server/api/routers/` (e.g., `user.ts`, `careerEvent.ts`, `upload.ts`, `example.ts`), create a corresponding file in `src/server/routers/`.
2. Convert tRPC procedures to JStack procedures:
   - Use `publicProcedure` for public endpoints.
   - For protected endpoints, implement authentication middleware in JStack if needed.
3. Move all logic (queries, mutations) into JStack procedures.
4. Replace `ctx.db` with Drizzle ORM access.
5. Replace `ctx.session` with the new JStack context (implement session if needed).
6. Test each router after migration.

## Example
- tRPC: `getProfile: protectedProcedure.query(...)`
- JStack: `getProfile: protectedProcedure.get(({ c }) => { ... })`
