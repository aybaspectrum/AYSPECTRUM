# Step 3: Database Layer Migration

## Goal
Migrate from Prisma to Drizzle ORM.

## Instructions
1. Translate `AYAIbackup/prisma/schema.prisma` models to Drizzle ORM models in `src/server/db/schema.ts`.
2. For each model, define the schema using Drizzle's API.
3. Update all database calls in routers to use Drizzle's query syntax.
4. Test database access for each migrated model.

## Example
- Prisma: `model User { ... }`
- Drizzle: `export const users = pgTable('users', { ... })`
