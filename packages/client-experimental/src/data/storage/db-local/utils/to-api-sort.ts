import type { ThoughtsSort } from "@altered/shared-experimental/api/contract/thoughts/get-many.ts"
import type { ParsedOrderBy } from "@tanstack/db"

function localDatabaseSortToApiSort(
    localDatabaseSorts: ParsedOrderBy[],

    target: { endpoint: "thoughts"; method: "GET" }
): ThoughtsSort | null {
    if (target.endpoint !== "thoughts" || target.method !== "GET")
        throw new Error("Unsupported conversion target.", {
            cause: {
                endpoint: target.endpoint,
                method: target.method
            }
        })

    if (localDatabaseSorts.length === 0) return null

    const [primarySort, tieBreakerSort] = localDatabaseSorts

    //  Start of non-understood logic.

    const isSupportedOrder =
        localDatabaseSorts.length === 2 &&
        primarySort?.field.join(".") === "createdAt" &&
        tieBreakerSort?.field.join(".") === "id" &&
        primarySort.direction === tieBreakerSort.direction

    if (!(isSupportedOrder && primarySort))
        throw new Error(
            `Thoughts can only be ordered by \`createdAt\`, then \`id\` in the same direction. Requested: ${localDatabaseSorts.map(sort => `${sort.field.join(".")} ${sort.direction}`).join(", ")}.`
        )

    return { field: "createdAt", direction: primarySort.direction }

    //  End of non-understood logic.
}

export { localDatabaseSortToApiSort }
