# Step 4: Context & Middleware

## Goal
Recreate tRPC context (db, session, etc.) in JStack.

## Instructions
1. Implement a context provider in `src/server/jstack.ts` to inject database and session/auth info.
2. If authentication is required, port or implement auth middleware using JStack's middleware system.
3. Ensure all procedures receive the correct context.
4. Test context and middleware with protected endpoints.
