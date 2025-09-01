# Step 2: Main App Router

## Goal
Merge all routers into the main JStack app router.

## Instructions
1. In `src/server/index.ts`, import all routers from `src/server/routers/`.
2. Add each router to the `mergeRouters` call.
3. Ensure the API base path and error handling are set up as in the JStack docs.
4. Export the `appRouter` and its type.

## Example
```ts
import { userRouter } from "./routers/user-router";
const appRouter = j.mergeRouters(api, { user: userRouter, ... });
```
