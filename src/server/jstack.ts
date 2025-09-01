


import { sql } from "@vercel/postgres"
import { drizzle } from "drizzle-orm/vercel-postgres"
import { jstack } from "jstack"

interface Env {
  Bindings: { POSTGRES_URL: string }
}

export const j = jstack.init<Env>()

/**
 * Type-safely injects database into all procedures
 * 
 * @see https://jstack.app/docs/backend/middleware
 */

// Example session extraction middleware
const sessionMiddleware = j.middleware(async ({ c, next }) => {
  // TODO: Replace with real session extraction logic (e.g., from cookie/JWT)
  // Example: const userId = extractUserIdFromCookieOrHeader(c.req)
  const userId = undefined; // Set to a string user ID if authenticated
  return await next({ userId });
});

const databaseMiddleware = j.middleware(async ({ next, ctx }) => {
  // automatically reads POSTGRES_URL environment variable
  const db = drizzle(sql)
  return await next({ ...ctx, db })
})

/**
 * Public (unauthenticated) procedures
 *
 * This is the base piece you use to build new queries and mutations on your API.
 */
export const publicProcedure = j.procedure.use(sessionMiddleware).use(databaseMiddleware)

/**
 * Protected (authenticated) procedures
 * Throws 401 if userId is not present in context
 */
export const protectedProcedure = publicProcedure.use(
  j.middleware(async ({ ctx, next, c }) => {
    // @ts-expect-error: userId is injected by sessionMiddleware
    if (!ctx.userId) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    return next();
  })
);
