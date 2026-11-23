import { withContext } from "../../components/context/with.tsx"
import { ViewThoughtsList } from "./list.tsx"

function ViewThoughts() {
    return <ViewThoughtsList />
}

const ViewThoughtsCommand = withContext(ViewThoughts)

export { ViewThoughtsCommand }
