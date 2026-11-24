import { apiCacheStaleAfterMs } from "@altered/shared-experimental/config/cache.ts"
import { apiDefaultPageLimit } from "@altered/shared-experimental/config/pagination.ts"
import type { ALTEREDThought } from "@altered/shared-experimental/models/thoughts/definitions.ts"
import { BasicIndex, collectionOptions } from "@tanstack/db"
import type { QueryClient } from "@tanstack/query-core"
import {
    createCursorPager,
    queryCollectionOptions
} from "@tanstack/query-db-collection"
import { apiRpcClient } from "../../../../api/rpc/client.ts"
import { localDatabaseQueryOptionsToApiQueryOptions } from "../utils/to-api-query-options.ts"

const thoughtsQueryKeyPrefix = ["thoughts"] as const

const thoughtsLocalDatabaseQueryTable = collectionOptions(
    "thoughts",

    client => {
        const queryClient = client.requireDependency<QueryClient>("queryClient")

        return queryCollectionOptions({
            id: "thoughts",

            queryClient,
            queryKey: [...thoughtsQueryKeyPrefix, "rows"],
            staleTime: apiCacheStaleAfterMs,

            syncMode: "on-demand",

            getKey: (thought: ALTEREDThought) => thought.id,

            autoIndex: "eager",
            defaultIndexType: BasicIndex,

            queryFn: context => {
                const localDatabaseQueryOptions =
                    context.meta?.loadSubsetOptions

                const apiQueryOptions =
                    localDatabaseQueryOptionsToApiQueryOptions(
                        localDatabaseQueryOptions,

                        { endpoint: "thoughts", method: "GET" }
                    )

                const pager = createCursorPager<ALTEREDThought>({
                    queryClient,

                    queryKey: [
                        ...thoughtsQueryKeyPrefix,
                        "cursor-pages",

                        apiQueryOptions
                    ],

                    staleTime: apiCacheStaleAfterMs,

                    fetchPage: async (cursor, signal) => {
                        const { thoughts, pagination } =
                            await apiRpcClient.thoughts.getMany(
                                {
                                    ...apiQueryOptions,

                                    pagination: {
                                        cursor,

                                        limit: apiDefaultPageLimit
                                    }
                                },

                                { signal }
                            )

                        return {
                            rows: thoughts,

                            nextCursor: pagination.nextCursor
                        }
                    }
                })

                return pager.read(
                    {
                        offset: localDatabaseQueryOptions?.offset,

                        limit: localDatabaseQueryOptions?.limit
                    },

                    context.signal
                )
            }
        })
    }
)

export { thoughtsLocalDatabaseQueryTable, thoughtsQueryKeyPrefix }
