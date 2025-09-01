# Step 5: API Entrypoint

## Goal
Route all API requests through the JStack app router.

## Instructions
1. Ensure `src/app/api/[[...route]]/route.ts` is set up to handle all API requests via the JStack handler.
2. Test API endpoints using the new routing structure.

## Example
```ts
import appRouter from "@/server";
import { handle } from "hono/vercel";
export const GET = handle(appRouter.handler);
export const POST = handle(appRouter.handler);
```
