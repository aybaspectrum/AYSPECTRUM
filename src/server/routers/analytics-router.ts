import { j, publicProcedure } from "../jstack";
import { z } from "zod";

export const analyticsRouter = j.router({
  health: publicProcedure.get(({ c }) => c.json({ status: "ok" })),
  track: publicProcedure
    .input(z.object({ event: z.string().min(1), props: z.record(z.any()).optional() }))
    .post(({ c, input }) => c.json({ received: true, event: input.event })),
});
