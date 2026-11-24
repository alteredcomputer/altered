import type { APIInputs } from "@altered/shared-experimental/api/contract/index.ts"
import { thoughtsFilterConditionSchema } from "@altered/shared-experimental/api/contract/thoughts/get-many.ts"
import type { LoadSubsetOptions } from "@tanstack/db"
import { parseLoadSubsetOptions } from "@tanstack/query-db-collection"
import { localDatabaseSortToApiSort } from "./to-api-sort.ts"

type LocalDatabaseQueryOptionsToAPIQueryOptionsResult = Pick<
    APIInputs["thoughts"]["getMany"],
    "filter" | "sort"
>

function localDatabaseQueryOptionsToApiQueryOptions(
    localDatabaseQueryOptions: LoadSubsetOptions | undefined,

    target: { endpoint: "thoughts"; method: "GET" }
): LocalDatabaseQueryOptionsToAPIQueryOptionsResult {
    if (target.endpoint !== "thoughts" || target.method !== "GET")
        throw new Error("Unsupported conversion target.", {
            cause: {
                endpoint: target.endpoint,
                method: target.method
            }
        })

    const { filters: localDbFilters, sorts: localDbSorts } =
        parseLoadSubsetOptions(localDatabaseQueryOptions)

    const apiFilterConditionsSchema = thoughtsFilterConditionSchema.array()

    const localDbFilterConditions = localDbFilters.map(comparison => ({
        field: comparison.field.join("."),
        operator: comparison.operator,
        value: comparison.value
    }))

    const apiFilterConditions = apiFilterConditionsSchema.assert(
        localDbFilterConditions
    )

    return {
        filter: apiFilterConditions,
        sort: localDatabaseSortToApiSort(localDbSorts, target) ?? undefined
    }
}

export {
    type LocalDatabaseQueryOptionsToAPIQueryOptionsResult,
    localDatabaseQueryOptionsToApiQueryOptions
}
