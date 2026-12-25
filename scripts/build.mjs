import { spawnSync } from "child_process";
import path from "path";

const nextBin = path.join(
  process.cwd(),
  "node_modules",
  "next",
  "dist",
  "bin",
  "next"
);

// Webpack has a known path-escaping bug when the directory contains '#',
// so use Turbopack locally if cwd contains '#', and standard next build on CI/Netlify.
const args = process.cwd().includes("#") ? ["build", "--turbopack"] : ["build"];

const result = spawnSync(process.execPath, [nextBin, ...args], {
  stdio: "inherit",
});

process.exit(result.status ?? 1);
