import { j, publicProcedure } from "../jstack";
import { z } from "zod";

export const nodeRouter = j.router({
  health: publicProcedure.get(({ c }) => c.json({ status: "ok" })),
  create: publicProcedure
    .input(z.object({ text: z.string().min(1), type: z.string().optional() }))
    .post(({ c, input }) => c.json({ id: "stub-node", ...input })),
});
