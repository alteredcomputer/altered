import { List } from "@raycast/api"
import { ViewThoughtsListActions } from "./list-actions.tsx"
import { ViewThoughtsListContent } from "./list-content.tsx"
import { useThoughts } from "./use-thoughts.ts"

function ViewThoughtsList() {
    const { thoughts, isLoading, isLoadingError, refresh, pagination } =
        useThoughts()

    return (
        <List
            actions={<ViewThoughtsListActions refresh={refresh} />}
            isLoading={isLoading}
            navigationTitle="View Thoughts"
            pagination={pagination}
        >
            <ViewThoughtsListContent
                isLoadingError={isLoadingError}
                refresh={refresh}
                thoughts={thoughts}
            />
        </List>
    )
}

export { ViewThoughtsList }
