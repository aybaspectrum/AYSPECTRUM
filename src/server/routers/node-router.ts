
import { z } from "zod"
import DOMPurify from "isomorphic-dompurify"
import { publicProcedure, j } from "../jstack"
import { nodes } from "../db/nodes"

export const nodeRouter = j.router({
  create: publicProcedure
    .input(
      z.object({
        text: z.string().min(1).max(256),
        type: z.string().optional(),
        sessionId: z.string().optional(),
        userId: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx, c }) => {
      // Sanitize input
      const cleanText = DOMPurify.sanitize(input.text)
      const cleanType = input.type ? DOMPurify.sanitize(input.type) : undefined
      const [created] = await ctx.db.insert(nodes).values({
        text: cleanText,
        type: cleanType,
        sessionId: input.sessionId,
        userId: input.userId,
      }).returning()
      if (!created) throw new Error("Node creation failed");
      return c.json({
        id: created.id,
        text: created.text,
        type: created.type,
        sessionId: created.sessionId,
        userId: created.userId,
        createdAt: created.createdAt,
      })
    })
})
