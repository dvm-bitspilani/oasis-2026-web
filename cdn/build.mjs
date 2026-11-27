// Copies the images listed in assets.json from src/assets into cdn/dist,
// which the "oasis-2026-static" Worker serves at https://static.bits-oasis.org/.
// Run from the repo root: `node cdn/build.mjs` (or `npm run cdn:deploy`).
import { copyFileSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const cdnDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(cdnDir, "..");
const outDir = join(cdnDir, "dist");
const assets = JSON.parse(readFileSync(join(cdnDir, "assets.json"), "utf8"));

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

for (const [name, source] of Object.entries(assets)) {
  copyFileSync(join(repoRoot, source), join(outDir, name));
}
copyFileSync(join(cdnDir, "_headers"), join(outDir, "_headers"));

console.log(`Copied ${Object.keys(assets).length} assets to ${outDir}`);
