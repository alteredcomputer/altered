import type { ALTEREDThought } from "@altered/shared-experimental/models/thoughts/definitions.ts"

function createViewThoughtsListItemAccessories(thought: ALTEREDThought) {
    return [
        {
            date: thought.createdAt,

            tooltip: `Created: ${thought.createdAt.toLocaleString()}`
        }
    ]
}

export { createViewThoughtsListItemAccessories }
