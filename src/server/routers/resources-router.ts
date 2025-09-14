import { j, publicProcedure } from "../jstack";
import { z } from "zod";

export const resourcesRouter = j.router({
  health: publicProcedure.get(({ c }) => c.json({ status: "ok" })),
  fetchForTheme: publicProcedure
    .input(z.object({ themeText: z.string().min(1) }))
    .get(({ c, input }) => c.json({ theme: input.themeText, resources: [] })),
});
