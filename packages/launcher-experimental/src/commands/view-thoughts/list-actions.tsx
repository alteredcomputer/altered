import { Action, ActionPanel, Icon } from "@raycast/api"

function ViewThoughtsListActions({ refresh }: { refresh: () => void }) {
    return (
        <ActionPanel>
            <Action
                icon={Icon.ArrowClockwise}
                onAction={refresh}
                shortcut={{ modifiers: ["cmd"], key: "r" }}
                title="Refresh Thoughts"
            />
        </ActionPanel>
    )
}

export { ViewThoughtsListActions }
