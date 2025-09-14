import { j, publicProcedure } from "../jstack";
import { z } from "zod";

export const insightRouter = j.router({
  health: publicProcedure.get(({ c }) => c.json({ status: "ok" })),
  synthesizeTheme: publicProcedure
    .input(z.object({ nodes: z.array(z.object({ id: z.string(), text: z.string() })) }))
    .post(({ c, input }) => c.json({ theme: "clarity-seeking", nodes: input.nodes.length })),
});
