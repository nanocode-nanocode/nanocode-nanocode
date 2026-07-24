import { $ } from "bun"

await $`bun ./scripts/copy-icons.ts ${process.env.NANOCODE_CHANNEL ?? "dev"}`

await $`cd ../nanocode && bun script/build-node.ts`
