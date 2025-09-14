import { j, publicProcedure } from "../jstack";
import { z } from "zod";

export const journalRouter = j.router({
  health: publicProcedure.get(({ c }) => c.json({ status: "ok" })),
  createEncrypted: publicProcedure
    .input(z.object({ content: z.string().min(1) }))
    .post(({ c, input }) => c.json({ id: "stub-journal", stored: true })),
});
