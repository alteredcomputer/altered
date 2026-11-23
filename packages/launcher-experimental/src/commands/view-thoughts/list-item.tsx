import type { ALTEREDThought } from "@altered/shared-experimental/models/thoughts/definitions.ts"
import { List } from "@raycast/api"
import { useMemo } from "react"
import { createViewThoughtsListItemAccessories } from "./create-list-item-accessories.ts"
import { ViewThoughtsListItemActions } from "./list-item-actions.tsx"

function ViewThoughtsListItem({
    thought,

    refresh
}: {
    thought: ALTEREDThought

    refresh: () => void
}) {
    const accessories = useMemo(
        () => createViewThoughtsListItemAccessories(thought),

        [thought]
    )

    return (
        <List.Item
            accessories={accessories}
            actions={
                <ViewThoughtsListItemActions
                    refresh={refresh}
                    thought={thought}
                />
            }
            id={thought.id}
            key={thought.id}
            subtitle={thought.content}
            title={thought.alias}
        />
    )
}

export { ViewThoughtsListItem }
