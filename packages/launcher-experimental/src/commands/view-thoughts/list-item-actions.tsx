import type { ALTEREDThought } from "@altered/shared-experimental/models/thoughts/definitions.ts"
import { Action, ActionPanel, Icon } from "@raycast/api"

function ViewThoughtsListItemActions({
    thought,

    refresh
}: {
    thought: ALTEREDThought

    refresh: () => void
}) {
    return (
        <ActionPanel>
            <Action.CopyToClipboard
                content={thought.content}
                title="Copy Content"
            />

            <Action
                icon={Icon.ArrowClockwise}
                onAction={refresh}
                shortcut={{ modifiers: ["cmd"], key: "r" }}
                title="Refresh Thoughts"
            />
        </ActionPanel>
    )
}

export { ViewThoughtsListItemActions }
