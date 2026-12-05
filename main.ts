// Sorry About the API Bill — entry v2 (MC3)
// Writes the final one-line apology to /output/entry.txt.
// Node 22+ (runs its TypeScript as-is). No dependencies, no network.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { Buffer } from "node:buffer";
import { join } from "node:path";

// Final line, byte-locked: 116 chars / 116 bytes, 18 words, 100% ASCII.
// sha256: efe89a3e754cb9e3e5f1a51d8ecfd3b781299b21d787a2de6bd5b8c6c31e104b
const ENTRY =
  "I spent $3,900 checking whether we had $3,900. Monthly API budget gone overnight. Replaced the LLM with subtraction.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);

// Self-check: read back and verify byte-identical output + bounty gate.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  console.error("MISMATCH: written entry.txt differs from expected text");
  process.exit(1);
}
if (written.trim().length === 0) {
  console.error("GATE FAIL: entry is only white space");
  process.exit(1);
}
if (written.length < 1 || written.length > 140) {
  console.error(`GATE FAIL: ${written.length} chars, must be 1-140`);
  process.exit(1);
}
if (Buffer.byteLength(written, "utf8") !== written.length) {
  console.error("GATE FAIL: entry is not pure ASCII");
  process.exit(1);
}
const wordCount = written.trim().split(/\s+/).length;
if (wordCount > 20) {
  console.error(`GATE FAIL: ${wordCount} words, must be <= 20`);
  process.exit(1);
}
const digest = createHash("sha256").update(written, "utf8").digest("hex");
if (digest !== "efe89a3e754cb9e3e5f1a51d8ecfd3b781299b21d787a2de6bd5b8c6c31e104b") {
  console.error(`SHA FAIL: ${digest}`);
  process.exit(1);
}
console.log(`self-check OK: ${written.length} chars, ${wordCount} words, sha256 ${digest.slice(0, 8)}...`);

