// Entry for the make.fun bounty "Rejected Olympic Sports"
// (u-motasimfuad-rejected-olympic-sports-9d83e7da).
// Writes one funny single-line rejected Olympic sport to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Synchronised napping: four athletes, one sofa, and a gold medal for whoever snores last.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// The gate requires UTF-8 text: confirm the written bytes decode back
// to exactly the same string.
const writtenBytes = readFileSync(OUTPUT_PATH);
if (writtenBytes.toString("utf8") !== ENTRY) {
  throw new Error("UTF-8 round-trip mismatch in /output/entry.txt");
}

const readBack = readFileSync(OUTPUT_PATH, "utf8");
if (readBack !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt does not match the entry");
}

console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
