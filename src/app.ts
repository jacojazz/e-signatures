import type {App} from "attio"

import {helloWorldAction} from "./hello-world-action"

export const app: App = {
    record: {
        actions: [helloWorldAction],
        bulkActions: [],
    },
}
