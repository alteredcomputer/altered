import { alteredThoughtIdSchema } from "@altered/shared-experimental/models/thoughts/schemas.ts"
import { type } from "arktype"
import type { ThoughtsPosition } from "../../data/thoughts/get-many.ts"

const apiPaginationCursorSchema = type("string.json.parse").to({
    createdAt: "string.date.iso.parse",
    id: alteredThoughtIdSchema
})

function encodeApiPaginationCursor(position: ThoughtsPosition): string {
    const serializedPosition = JSON.stringify({
        createdAt: position.createdAt.toISOString(),
        id: position.id
    })

    return Buffer.from(serializedPosition).toString("base64url")
}

function decodeApiPaginationCursor(cursor: string): ThoughtsPosition | null {
    const decodedCursor = Buffer.from(cursor, "base64url").toString()

    const position = apiPaginationCursorSchema(decodedCursor)

    return position instanceof type.errors ? null : position
}

export { decodeApiPaginationCursor, encodeApiPaginationCursor }
