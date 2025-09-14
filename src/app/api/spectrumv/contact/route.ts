import appRouter from "@/server";
import { handle } from "hono/vercel";

// This routes /api/spectrumv/contact to the server router
export const POST = handle(appRouter.handler);
