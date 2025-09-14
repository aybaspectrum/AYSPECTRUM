import appRouter from "@/server";
import { handle } from "hono/vercel";

export const POST = handle(appRouter.handler);
