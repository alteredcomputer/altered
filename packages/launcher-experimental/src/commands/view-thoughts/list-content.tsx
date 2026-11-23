import type { ALTEREDThought } from "@altered/shared-experimental/models/thoughts/definitions.ts"
import { Icon, List } from "@raycast/api"
import { ViewThoughtsListActions } from "./list-actions.tsx"
import { ViewThoughtsListItem } from "./list-item.tsx"

function ViewThoughtsListContent({
    thoughts,

    isLoadingError,
    refresh
}: {
    thoughts: ALTEREDThought[]

    isLoadingError: boolean
    refresh: () => void
}) {
    if (isLoadingError) {
        return (
            <List.EmptyView
                actions={<ViewThoughtsListActions refresh={refresh} />}
                description="Check that the API is running, then refresh."
                icon={Icon.Warning}
                title="Couldn't load your thoughts."
            />
        )
    }

    if (thoughts.length === 0)
        return (
            <List.EmptyView
                actions={<ViewThoughtsListActions refresh={refresh} />}
                description="Create your first thought to get started."
                icon={Icon.PlusTopRightSquare}
                title="No thoughts found."
            />
        )

    return (
        <List.Section title="Thoughts">
            {thoughts.map(thought => (
                <ViewThoughtsListItem
                    key={thought.id}
                    refresh={refresh}
                    thought={thought}
                />
            ))}
        </List.Section>
    )
}

export { ViewThoughtsListContent }
