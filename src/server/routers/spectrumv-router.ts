import { j, publicProcedure } from "../jstack";
import { z } from "zod";
import { getDefaultCRM } from "../crm";

export const spectrumvRouter = j.router({
  // POST /api/spectrumv/contact
  contact: publicProcedure
    .input(z.object({
      name: z.string().min(1),
      email: z.string().email(),
      company: z.string().optional().default(""),
      message: z.string().min(1),
    }))
    .post(async ({ c, input }) => {
      const crm = getDefaultCRM();
      await crm.sendContact({ source: "spectrumv", ...input });
      return c.json({ ok: true });
    }),
  // POST /api/spectrumv/request-proposal
  requestProposal: publicProcedure
    .input(
      z.object({
        name: z.string().min(1),
        email: z.string().email(),
        company: z.string().optional().default(""),
        budget: z.string().optional().default(""),
        product: z.string().optional().default(""),
        goals: z.string().optional().default(""),
      })
    )
    .post(async ({ c, input }) => {
      const crm = getDefaultCRM();
      await crm.sendProposal({ source: "spectrumv", type: "request-proposal", ...input });
      return c.json({ ok: true });
    }),
});
