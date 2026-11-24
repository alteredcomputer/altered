import { alteredThoughtSchema } from "@altered/shared-experimental/models/thoughts/schemas.ts"

const thoughtFixtureDrafts = [
    {
        alias: "Restarts are the crux",
        content:
            "Every restart throws away the context I built. ALTERED exists to keep it.",
        createdAt: "2026-11-01T14:00:00.000Z"
    },
    {
        alias: "Code control first",
        content: "The first use case is ALTERED's own development.",
        createdAt: "2026-11-01T15:00:00.000Z"
    },
    {
        alias: "Never go backwards",
        content:
            "Never lose codebase progress again. It's the number one focus.",
        createdAt: "2026-11-01T16:00:00.000Z"
    },
    {
        alias: "Copy the best first",
        content: "Port my previous best code before writing anything new.",
        createdAt: "2026-11-01T17:00:00.000Z"
    },
    {
        alias: "Generated code is guilty",
        content: "Treat generated code as guilty until it proves itself.",
        createdAt: "2026-11-01T18:00:00.000Z"
    },
    {
        alias: "Read the docs",
        content: "Read every docs page in scope before writing code.",
        createdAt: "2026-11-01T19:00:00.000Z"
    },
    {
        alias: "Names over comments",
        content: "Clear names and named booleans. Comments are rare.",
        createdAt: "2026-11-01T20:00:00.000Z"
    },
    {
        alias: "Bleeding edge",
        content: "Bleeding edge is stable if it works.",
        createdAt: "2026-11-01T21:00:00.000Z"
    },
    {
        alias: "Completion over dates",
        content: "Timebox the work, but judge it by completion, not by dates.",
        createdAt: "2026-11-01T22:00:00.000Z"
    },
    {
        alias: "Bundle size",
        content: "Never drop a library just because of bundle size.",
        createdAt: "2026-11-01T23:00:00.000Z"
    },
    {
        alias: "TanStack Query",
        content: "Every launcher data load goes through TanStack Query.",
        createdAt: "2026-11-02T14:00:00.000Z"
    },
    {
        alias: "Raycast hooks out",
        content:
            "Raycast's data hooks broke pagination after every change. They're out.",
        createdAt: "2026-11-02T14:00:00.000Z"
    },
    {
        alias: "Arktype everywhere",
        content: "One Arktype schema, even inside Raycast.",
        createdAt: "2026-11-02T14:00:00.000Z"
    },
    {
        alias: "Memory across chats",
        content:
            "Memory across chats found the December usePromise failures. That's the product.",
        createdAt: "2026-11-02T15:00:00.000Z"
    },
    {
        alias: "Combine at the leaves",
        content:
            "Fetch each model on its own, and combine only where a view needs it.",
        createdAt: "2026-11-02T16:00:00.000Z"
    },
    {
        alias: "Optimistic and paginated",
        content:
            "An optimistic update must never stop the list from loading more.",
        createdAt: "2026-11-02T17:00:00.000Z"
    },
    {
        alias: "One page on reopen",
        content:
            "Reopening a list should show one page, not every page I ever loaded.",
        createdAt: "2026-11-02T18:00:00.000Z"
    },
    {
        alias: "Small chunks",
        content: "Small chunks, reviewed and committed by me.",
        createdAt: "2026-11-02T19:00:00.000Z"
    },
    {
        alias: "UI speed",
        content: "Raycast for UI speed. The browser stays the long-term home.",
        createdAt: "2026-11-02T20:00:00.000Z"
    },
    {
        alias: "The thought editor",
        content: "The thought editor is the core of ALTERED.",
        createdAt: "2026-11-02T21:00:00.000Z"
    },
    {
        alias: "Thoughts are raw",
        content: "A thought is my inner voice, not a summary of it.",
        createdAt: "2026-11-03T14:00:00.000Z"
    },
    {
        alias: "Alias and content",
        content: "The alias names a thought. The content is the thought.",
        createdAt: "2026-11-03T15:00:00.000Z"
    },
    {
        alias: "Datasets later",
        content: "Datasets group thoughts, but the list comes first.",
        createdAt: "2026-11-03T16:00:00.000Z"
    },
    {
        alias: "Keyboard first",
        content:
            "Everything reachable from the keyboard, nothing hidden behind a mouse.",
        createdAt: "2026-11-03T17:00:00.000Z"
    },
    {
        alias: "Timing every load",
        content: "Log how long every load takes, so slow paths can't hide.",
        createdAt: "2026-11-03T18:00:00.000Z"
    },
    {
        alias: "Imported together",
        content: "Thoughts imported in one batch share a creation time.",
        createdAt: "2026-11-03T19:00:00.000Z"
    },
    {
        alias: "Ties need an order",
        content:
            "Equal timestamps still need one stable order, so the ID breaks the tie.",
        createdAt: "2026-11-03T19:00:00.000Z"
    },
    {
        alias: "Cursors are opaque",
        content:
            "Clients pass the cursor back untouched. Only the server reads it.",
        createdAt: "2026-11-03T19:00:00.000Z"
    },
    {
        alias: "One error shape",
        content: "Every failure reaches the client in one shape.",
        createdAt: "2026-11-03T20:00:00.000Z"
    },
    {
        alias: "Contracts first",
        content: "The contract is written before the handler.",
        createdAt: "2026-11-03T21:00:00.000Z"
    },
    {
        alias: "Edges bundle",
        content: "Packages ship source. Only the edges bundle.",
        createdAt: "2026-11-04T14:00:00.000Z"
    },
    {
        alias: "Experimental tier",
        content:
            "Experimental code ships straight to production until previews earn their place.",
        createdAt: "2026-11-04T15:00:00.000Z"
    },
    {
        alias: "Secrets in one vault",
        content:
            "One 1Password vault holds every secret, pulled by hand when needed.",
        createdAt: "2026-11-04T16:00:00.000Z"
    },
    {
        alias: "Macros when needed",
        content: "Repository macros get built when they hurt, not before.",
        createdAt: "2026-11-04T17:00:00.000Z"
    },
    {
        alias: "Never stop optimizing",
        content:
            "Compare my best code, the docs' newest path, and something new before writing.",
        createdAt: "2026-11-04T18:00:00.000Z"
    },
    {
        alias: "Aha moments",
        content:
            "Write down every moment the system remembers something I forgot.",
        createdAt: "2026-11-04T19:00:00.000Z"
    },
    {
        alias: "God, wife, work",
        content: "The floor comes before the build.",
        createdAt: "2026-11-04T20:00:00.000Z"
    },
    {
        alias: "Progress is visible",
        content: "Every branch ends in something I can see working.",
        createdAt: "2026-11-04T20:00:00.000Z"
    },
    {
        alias: "Sprint one",
        content:
            "View Thoughts in Raycast, from a real database, signed in, timed.",
        createdAt: "2026-11-04T21:00:00.000Z"
    },
    {
        alias: "Hello, ALTERED",
        content: "The first thought the launcher ever showed.",
        createdAt: "2026-11-04T22:00:00.000Z"
    }
]

const generatedFixtureCount = 80

const generatedFixturesStartAt = Date.parse("2026-10-01T14:00:00.000Z")

const generatedFixturesBatchSize = 4

const generatedThoughtFixtureDrafts = Array.from(
    { length: generatedFixtureCount },

    (_, index) => ({
        alias: `Filler thought ${index + 1}`,
        content: `An older thought for paging through lists (${index + 1} of ${generatedFixtureCount}).`,

        createdAt: new Date(
            generatedFixturesStartAt +
                Math.floor(index / generatedFixturesBatchSize) * 1000 * 60 * 60
        ).toISOString()
    })
)

const thoughtFixtures = [
    ...generatedThoughtFixtureDrafts,

    ...thoughtFixtureDrafts
].map((draft, index) => {
    const createdAt = new Date(draft.createdAt)

    return alteredThoughtSchema.assert({
        id: `fixture-${String(index + 1).padStart(3, "0")}`,

        alias: draft.alias,
        content: draft.content,

        createdAt,
        updatedAt: createdAt,

        addedAt: createdAt
    })
})

export { thoughtFixtures }
