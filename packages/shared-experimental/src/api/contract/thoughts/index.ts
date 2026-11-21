import { thoughtsGetManyApiContractProcedure } from "./get-many.ts"

const thoughtsApiContract = {
    getMany: thoughtsGetManyApiContractProcedure
}

export { thoughtsApiContract }
