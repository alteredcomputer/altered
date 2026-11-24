import { DbClient as LocalDatabaseClient } from "@tanstack/react-db"
import type { QueryClient } from "@tanstack/react-query"

function createLocalDatabaseClient({
    queryClient
}: {
    queryClient: QueryClient
}) {
    return new LocalDatabaseClient({ queryClient })
}

export { createLocalDatabaseClient }
