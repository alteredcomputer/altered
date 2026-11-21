import { apiDefaultPageLimit } from "@altered/shared-experimental/config/pagination.ts"
import { getManyThoughts } from "../../../data/thoughts/get-many.ts"
import { apiProcedureFactory } from "../../factory/index.ts"
import {
    decodeApiPaginationCursor,
    encodeApiPaginationCursor
} from "../../pagination/cursor.ts"

const thoughtsGetManyApiProcedure =
    apiProcedureFactory.thoughts.getMany.handler(async ({ input, errors }) => {
        const cursor = input.pagination?.cursor ?? null

        const after = cursor === null ? null : decodeApiPaginationCursor(cursor)

        const isInvalidCursor = cursor !== null && after === null
        if (isInvalidCursor)
            throw errors.BAD_REQUEST({
                message:
                    "The pagination cursor isn't valid. Start again without one."
            })

        const { thoughts, hasMore } = await getManyThoughts({
            filter: input.filter ?? [],
            sort: input.sort ?? { field: "createdAt", direction: "desc" },
            after,
            limit: input.pagination?.limit ?? apiDefaultPageLimit
        })

        const lastThought = thoughts.at(-1)

        const nextCursor =
            hasMore && lastThought
                ? encodeApiPaginationCursor(lastThought)
                : null

        return {
            thoughts,

            pagination: { nextCursor }
        }
    })

export { thoughtsGetManyApiProcedure }
