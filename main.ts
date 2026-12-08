// Copies entry.txt byte-for-byte to the output directory.
// The formula text is the single source of truth; this program never edits it.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(new URL("./entry.txt", import.meta.url)));
const source = join(here, "entry.txt");
const text = readFileSync(source);
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, text);
console.log("Wrote " + text.length + " bytes to " + target);
