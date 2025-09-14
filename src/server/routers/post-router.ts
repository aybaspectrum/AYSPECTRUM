import { j, publicProcedure } from "../jstack";
import { z } from "zod";

// Minimal router stub for posts
export const postRouter = j.router({
  // GET /api/post/health
  health: publicProcedure.get(({ c }) => c.json({ status: "ok" })),

  // POST /api/post/create
  create: publicProcedure
    .input(z.object({ title: z.string().min(1) }))
    .post(({ c, input }) => c.json({ id: "stub", title: input.title })),
});
