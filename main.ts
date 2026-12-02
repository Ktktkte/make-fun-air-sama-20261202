import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

function loadLine(): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  return readFileSync(join(scriptDir, "line.txt"), "utf8").trim();
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
}

function main(): void {
  const line = loadLine();
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
}

main();
