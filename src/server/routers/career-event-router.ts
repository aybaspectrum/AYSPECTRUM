import { j, publicProcedure } from "../jstack";
import { careerEvents } from "../db/schema";
import { eq } from "drizzle-orm";

// NOTE: Replace this with your real session/user extraction logic
function getUserIdFromContext(c: any): string {
  // Example: return c.session?.user?.id;
  throw new Error("Session/user extraction not implemented");
}

export const careerEventRouter = j.router({
  getAll: publicProcedure.get(async ({ c, ctx }) => {
    const userId = getUserIdFromContext(c);
    const events = await ctx.db.select().from(careerEvents).where(eq(careerEvents.userId, userId));
    return c.json(events);
  }),

  create: publicProcedure.post(async ({ c, ctx }) => {
    const userId = getUserIdFromContext(c);
    const data = await c.req.json();
    // Validate data as needed
    const [created] = await ctx.db.insert(careerEvents).values({ ...data, userId }).returning();
    return c.json(created);
  }),


  getById: publicProcedure.get(async ({ c, ctx }) => {
    const userId = getUserIdFromContext(c);
    const { id } = c.req.query();
    if (!id) return c.json({ error: "Missing id" }, 400);
    const event = await ctx.db.select().from(careerEvents)
      .where(
        eq(careerEvents.id, id) && eq(careerEvents.userId, userId)
      ).limit(1);
    if (!event[0]) return c.json({ error: "Not found" }, 404);
    return c.json(event[0]);
  }),

  delete: publicProcedure.post(async ({ c, ctx }) => {
    const userId = getUserIdFromContext(c);
    const { id } = await c.req.json();
    if (!id) return c.json({ error: "Missing id" }, 400);
    const deleted = await ctx.db.delete(careerEvents)
      .where(
        eq(careerEvents.id, id) && eq(careerEvents.userId, userId)
      ).returning();
    if (!deleted[0]) return c.json({ error: "Not found or no permission" }, 404);
    return c.json({ success: true, deletedId: id });
  }),
});
