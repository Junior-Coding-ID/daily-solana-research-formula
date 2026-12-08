// The Daily Solana Research Formula — v3 entry (598 characters).
// Reads entry.txt next to this file (via import.meta.url) and writes it
// verbatim to /output/entry.txt when /output exists, otherwise to
// ./output/entry.txt next to this file. No network, no dependencies,
// Node APIs only (node:fs, node:url, node:path).
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ENTRY_PATH = join(HERE, "entry.txt");

function resolveOutDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    if (statSync("/output").isDirectory()) {
      return "/output";
    }
  } catch {
    // /output unavailable (e.g. exists as a file, or not creatable) —
    // fall through to the local output dir next to this file.
  }
  return join(HERE, "output");
}

function main(): void {
  const entry = readFileSync(ENTRY_PATH, "utf8");
  if (entry.length !== 598) {
    throw new Error(`entry.txt must be 598 chars, got ${entry.length}`);
  }
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");
  const check = readFileSync(outPath, "utf8");
  if (check !== entry) {
    throw new Error("output does not match entry.txt");
  }
  console.log(`wrote ${outPath} (${entry.length} chars, verified byte-identical)`);
}

main();
