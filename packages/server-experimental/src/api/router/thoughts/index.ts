import { thoughtsGetManyApiProcedure } from "./get-many.ts"

const thoughtsApiRouter = {
    getMany: thoughtsGetManyApiProcedure
}

export { thoughtsApiRouter }
