import { j, publicProcedure } from "../jstack";
import { z } from "zod";

export const pathRouter = j.router({
  health: publicProcedure.get(({ c }) => c.json({ status: "ok" })),
  create: publicProcedure
    .input(z.object({ name: z.string().min(1) }))
    .post(({ c, input }) => c.json({ id: "stub-path", name: input.name })),
});
