// The Daily Solana Research Formula — v5-A1 entrypoint.
// Reads entry.txt sitting next to this file and writes it verbatim to
// /output/entry.txt (grader bind-mount) or ./output/entry.txt as fallback.
// Validates length (590 chars / 590 bytes) and byte-identical round-trip
// with a SHA-256 check before exiting successfully.

import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const EXPECTED_CHARS = 590;
const EXPECTED_BYTES = 590;

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

const entry = readFileSync(entryPath, "utf8");
const entryBytes = Buffer.from(entry, "utf8");

if (entry.length !== EXPECTED_CHARS) {
  throw new Error(`entry length ${entry.length} chars, expected ${EXPECTED_CHARS}`);
}
if (entryBytes.length !== EXPECTED_BYTES) {
  throw new Error(`entry byte length ${entryBytes.length}, expected ${EXPECTED_BYTES}`);
}
if (entry.includes("\r")) {
  throw new Error("entry must use LF line endings only (found CR)");
}
if (entry.endsWith("\n")) {
  throw new Error("entry must not end with a trailing newline");
}
const lines = entry.split("\n");
if (lines.length !== 5) {
  throw new Error(`entry must have exactly 5 lines, found ${lines.length}`);
}

const sha256 = (buf: Buffer): string => createHash("sha256").update(buf).digest("hex");
const sourceHash = sha256(entryBytes);

let outDir = "/output";
try {
  if (!existsSync(outDir) || !statSync(outDir).isDirectory()) {
    outDir = join(here, "output");
  }
} catch {
  outDir = join(here, "output");
}
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entryBytes);

const roundTrip = readFileSync(outPath);
if (!roundTrip.equals(entryBytes)) {
  throw new Error("round-trip output differs from entry.txt byte-for-byte");
}
if (sha256(roundTrip) !== sourceHash) {
  throw new Error("round-trip SHA-256 mismatch");
}

console.log(`wrote ${outPath} (${entryBytes.length} bytes, sha256 ${sourceHash})`);
