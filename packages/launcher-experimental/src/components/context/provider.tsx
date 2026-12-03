import { DbProvider as LocalDatabaseProvider } from "@tanstack/react-db"
import { QueryClientProvider } from "@tanstack/react-query"
import type { ReactNode } from "react"
import { useState } from "react"
import { createApiQueryClient } from "../../api/query-client/create.ts"
import { createLocalDatabaseClient } from "../../data/storage/db-local/client.ts"

function ContextProvider({ children }: { children: ReactNode }) {
    const [queryClient] = useState(() => createApiQueryClient())

    const [localDatabaseClient] = useState(() =>
        createLocalDatabaseClient({ queryClient })
    )

    return (
        <QueryClientProvider client={queryClient}>
            <LocalDatabaseProvider client={localDatabaseClient}>
                {children}
            </LocalDatabaseProvider>
        </QueryClientProvider>
    )
}

export { ContextProvider }
