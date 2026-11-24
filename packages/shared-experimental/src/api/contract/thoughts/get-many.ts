import { type } from "arktype"
import { apiMaximumPageLimit } from "../../../config/pagination.ts"
import {
    alteredThoughtIdSchema,
    alteredThoughtSchema
} from "../../../models/thoughts/schemas.ts"
import { apiContractFactory } from "../factory.ts"

const thoughtsFilterConditionSchema = type({
    field: "'createdAt'",
    operator: "'eq' | 'lt' | 'lte' | 'gt' | 'gte'",
    value: "Date"
})
    .or({
        field: "'id'",
        operator: "'eq'",
        value: alteredThoughtIdSchema
    })
    .or({
        field: "'id'",
        operator: "'in'",
        value: alteredThoughtIdSchema.array().atMostLength(apiMaximumPageLimit)
    })

const thoughtsSortSchema = type({
    field: "'createdAt'",
    direction: "'asc' | 'desc'"
})

const thoughtsGetManyApiContractProcedure = apiContractFactory
    .input(
        type({
            "filter?": thoughtsFilterConditionSchema.array(),
            "sort?": thoughtsSortSchema,

            "pagination?": {
                "cursor?": "string | null",
                "limit?": type("number.integer")
                    .atLeast(1)
                    .atMost(apiMaximumPageLimit)
            }
        })
    )
    .output(
        type({
            thoughts: alteredThoughtSchema.array(),

            pagination: {
                nextCursor: "string | null"
            }
        })
    )

type ThoughtsFilterCondition = typeof thoughtsFilterConditionSchema.infer
type ThoughtsSort = typeof thoughtsSortSchema.infer

export {
    type ThoughtsFilterCondition,
    type ThoughtsSort,
    thoughtsFilterConditionSchema,
    thoughtsGetManyApiContractProcedure
}
