// One Line, 2027 — entry writer.
// Writes a single bold prediction (<= 200 chars) to /output/entry.txt.
// No network, no input files, no secrets: the line is baked into this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The entry: one sentence, specific (Bitcoin passes gold's market cap),
// bold (a ~10x move in a year), with a twist: five thousand years of
// metal beaten by twelve words nobody wrote down (a seed phrase).
const ENTRY =
  "In 2027 Bitcoin passes gold's market cap, and five thousand years of metal lose to twelve words nobody wrote down.";

function main(): void {
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${chars.length} chars to ${OUTPUT_PATH}`);
}

main();
