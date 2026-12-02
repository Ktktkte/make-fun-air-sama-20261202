import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Semua path diselesaikan relatif terhadap file skrip ini, bukan cwd.
const scriptDir = dirname(fileURLToPath(import.meta.url));

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function loadLine(): string {
  const raw = readFileSync(join(scriptDir, "line.txt"), "utf8");
  const line = raw.trim();
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `line.txt must hold ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`
    );
  }
  if (/\s/.test(line) === false && line.length === 0) {
    throw new Error("line.txt must not be blank");
  }
  return line;
}

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir || dir.trim().length === 0) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return dir;
}

function main(): void {
  const line = loadLine();
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

main();
