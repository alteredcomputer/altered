import type { ThoughtsSort } from "@altered/shared-experimental/api/contract/thoughts/get-many.ts"
import type { ParsedOrderBy } from "@tanstack/db"

/**
 * @remarks Incorrectly mapped ID sort conditions. Currently, the server always sorts IDs in the same direction.
 */
const tmp_stringifiedLocalDatabaseSortsToApiSortMap: Record<string, ThoughtsSort> =
    {
        "createdAt desc, id desc": { field: "createdAt", direction: "desc" },
        "createdAt asc, id asc": { field: "createdAt", direction: "asc" }
    }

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

    const stringifiedLocalDatabaseSorts = localDatabaseSorts
        .map(sort => `${sort.field.join(".")} ${sort.direction}`)
        .join(", ")

    const apiSort =
        tmp_stringifiedLocalDatabaseSortsToApiSortMap[
            stringifiedLocalDatabaseSorts
        ] ?? null

    if (!apiSort)
        throw new Error(
            `Unsupported conversion of local database sort '${stringifiedLocalDatabaseSorts}' to API sort.`,
            {
                cause: {
                    sorts: localDatabaseSorts
                }
            }
        )

    return apiSort
}

export { localDatabaseSortToApiSort }
