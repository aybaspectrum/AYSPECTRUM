import { j } from "./jstack"
import { postRouter } from "./routers/post-router"
import { nodeRouter } from "./routers/node-router"
import { userRouter } from "./routers/user-router"
import { insightRouter } from "./routers/insight-router"
import { resourcesRouter } from "./routers/resources-router"
import { pathRouter } from "./routers/path-router"
import { journalRouter } from "./routers/journal-router"
import { analyticsRouter } from "./routers/analytics-router"
import { spectrumvRouter } from "./routers/spectrumv-router"

/**
 * This is your base API.
 * Here, you can handle errors, not-found responses, cors and more.
 *
 * @see https://jstack.app/docs/backend/app-router
 */
const api = j
  .router()
  .basePath("/api")
  .use(j.defaults.cors)
  .onError(j.defaults.errorHandler)

/**
 * This is the main router for your server.
 * All routers in /server/routers should be added here manually.
 */
const appRouter = j.mergeRouters(api, {
  post: postRouter,
  node: nodeRouter,
  user: userRouter,
  insight: insightRouter,
  resources: resourcesRouter,
  path: pathRouter,
  journal: journalRouter,
  analytics: analyticsRouter,
  spectrumv: spectrumvRouter,
})

export type AppRouter = typeof appRouter

export default appRouter
