import { j, publicProcedure } from "../jstack";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";

// NOTE: Replace this with your real session/user extraction logic
function getUserIdFromContext(c: any): string {
  // Example: return c.session?.user?.id;
  throw new Error("Session/user extraction not implemented");
}

export const userRouter = j.router({
  getProfile: publicProcedure.get(async ({ c, ctx }) => {
    const userId = getUserIdFromContext(c);
    const user = await ctx.db.select().from(users).where(eq(users.id, userId)).limit(1);
    if (!user[0]) {
      return c.json({ error: "User not found" }, 404);
    }
    return c.json(user[0]);
  }),

  completeOnboarding: publicProcedure.post(async ({ c, ctx }) => {
    const userId = getUserIdFromContext(c);
    const { consentGranted } = await c.req.json();
    const updated = await ctx.db.update(users)
      .set({ onboardingCompleted: true, consentGranted })
      .where(eq(users.id, userId))
      .returning();
    if (!updated[0]) {
      return c.json({ error: "User not found" }, 404);
    }
    return c.json({
      id: updated[0].id,
      onboardingCompleted: updated[0].onboardingCompleted,
      consentGranted: updated[0].consentGranted,
    });
  }),

  needsOnboarding: publicProcedure.get(async ({ c, ctx }) => {
    const userId = getUserIdFromContext(c);
    const user = await ctx.db.select({ onboardingCompleted: users.onboardingCompleted })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);
    return c.json({ needsOnboarding: !user[0]?.onboardingCompleted });
  }),
});
