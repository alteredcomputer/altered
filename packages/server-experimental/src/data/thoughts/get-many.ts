import type {
    ThoughtsFilterCondition,
    ThoughtsSort
} from "@altered/shared-experimental/api/contract/thoughts/get-many.ts"
import type { ALTEREDThought } from "@altered/shared-experimental/models/thoughts/definitions.ts"
import { thoughtFixtures } from "./fixtures.ts"

type ThoughtsPosition = Pick<ALTEREDThought, "createdAt" | "id">

const comparisonOperators = {
    eq: (difference: number) => difference === 0,
    lt: (difference: number) => difference < 0,
    lte: (difference: number) => difference <= 0,
    gt: (difference: number) => difference > 0,
    gte: (difference: number) => difference >= 0
}

function matchesThoughtsFilterCondition({
    thought,
    condition
}: {
    thought: ALTEREDThought
    condition: ThoughtsFilterCondition
}): boolean {
    if (condition.field === "createdAt")
        return comparisonOperators[condition.operator](
            thought.createdAt.getTime() - condition.value.getTime()
        )

    return condition.operator === "in"
        ? condition.value.includes(thought.id)
        : thought.id === condition.value
}

function compareIds(first: string, second: string): number {
    if (first === second) return 0

    return first < second ? -1 : 1
}

/**
 * @remarks The ID breaks ties between equal creation times, in the same direction, so every position is unique.
 */
function compareThoughtsPositions({
    first,
    second,
    sort
}: {
    first: ThoughtsPosition
    second: ThoughtsPosition
    sort: ThoughtsSort
}): number {
    const ascendingDifference =
        first.createdAt.getTime() - second.createdAt.getTime() ||
        compareIds(first.id, second.id)

    return sort.direction === "asc" ? ascendingDifference : -ascendingDifference
}

function getManyThoughts({
    filter,
    sort,
    after,
    limit
}: {
    filter: ThoughtsFilterCondition[]
    sort: ThoughtsSort
    after: ThoughtsPosition | null
    limit: number
}): Promise<{ thoughts: ALTEREDThought[]; hasMore: boolean }> {
    const matchingThoughts = thoughtFixtures
        .filter(thought =>
            filter.every(condition =>
                matchesThoughtsFilterCondition({ thought, condition })
            )
        )
        .filter(
            thought =>
                after === null ||
                compareThoughtsPositions({
                    first: thought,
                    second: after,
                    sort
                }) > 0
        )
        .sort((first, second) =>
            compareThoughtsPositions({ first, second, sort })
        )

    const hasMore = matchingThoughts.length > limit

    return Promise.resolve({
        thoughts: matchingThoughts.slice(0, limit),
        hasMore
    })
}

export { getManyThoughts, type ThoughtsPosition }
