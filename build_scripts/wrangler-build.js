import { spawnSync } from "node:child_process";
import { log } from "./log.js";

if (process.env.WRANGLER_COMMAND !== "dev") {
  log(`skip (${process.env.WRANGLER_COMMAND ?? "unset"})`);
  process.exit(0);
}

const result = spawnSync("npm", ["run", "build"], { stdio: "inherit" });
if (result.error) console.error(result.error);
process.exit(result.status ?? 1);
