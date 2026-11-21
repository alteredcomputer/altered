import { apiRootRouterFactory } from "../factory/index.ts"
import { systemApiRouter } from "./system/index.ts"
import { thoughtsApiRouter } from "./thoughts/index.ts"

const apiRouter = apiRootRouterFactory.router({
    system: systemApiRouter,
    thoughts: thoughtsApiRouter
})

type APIRouter = typeof apiRouter

export { type APIRouter, apiRouter }
