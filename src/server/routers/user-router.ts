import { j, publicProcedure } from "../jstack";
import { z } from "zod";

export const userRouter = j.router({
  health: publicProcedure.get(({ c }) => c.json({ status: "ok" })),
  get: publicProcedure
    .input(z.object({ id: z.string().min(1) }))
    .get(({ c, input }) => c.json({ id: input.id, name: "Stub User" })),
});
