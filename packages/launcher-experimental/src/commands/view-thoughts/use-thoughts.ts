import {
    thoughtsLocalDatabaseQueryTable,
    thoughtsQueryKeyPrefix
} from "@altered/client-experimental/data/storage/db-local/tables/thoughts.ts"
import { launcherListPageSize } from "@altered/shared-experimental/config/pagination.ts"
import { useLiveInfiniteQuery } from "@tanstack/react-db"
import { useQueryClient } from "@tanstack/react-query"
import { useCallback, useMemo } from "react"

function useThoughts() {
    const queryClient = useQueryClient()

    const {
        data: thoughts,

        isLoading,
        isLoadingError,

        isFetchingNextPage,
        hasNextPage,
        fetchNextPage,

        health
    } = useLiveInfiniteQuery(
        query =>
            query
                .from({ thought: thoughtsLocalDatabaseQueryTable })
                .orderBy(({ thought }) => thought.createdAt, "desc")
                .orderBy(({ thought }) => thought.id, {
                    direction: "desc",
                    stringSort: "lexical"
                }),

        { pageSize: launcherListPageSize }
    )

    const refresh = useCallback(async () => {
        await queryClient.cancelQueries({
            queryKey: thoughtsQueryKeyPrefix
        })

        await queryClient.invalidateQueries({
            queryKey: thoughtsQueryKeyPrefix
        })
    }, [queryClient])

    const pagination = useMemo(
        () => ({
            pageSize: launcherListPageSize,

            hasMore: hasNextPage,
            onLoadMore: fetchNextPage
        }),

        [hasNextPage, fetchNextPage]
    )

    return {
        thoughts,

        isLoading: isLoading || isFetchingNextPage,
        isLoadingError,

        refresh,

        pagination,

        health
    }
}

export { useThoughts }
