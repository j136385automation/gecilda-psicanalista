import { spawnSync } from "node:child_process";

// Some existing Workers Builds projects only run the default deploy command.
// Build the Vinext artifact during installation in that environment so
// `wrangler deploy` always receives dist/server and dist/client.
if (process.env.WORKERS_CI === "1") {
  const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
  const result = spawnSync(npmCommand, ["run", "build"], {
    stdio: "inherit",
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}
