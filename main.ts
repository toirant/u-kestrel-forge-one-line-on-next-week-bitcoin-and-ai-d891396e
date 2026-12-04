// One Line on Next Week: Bitcoin and AI Agents
// (make.fun bounty u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
//
// The program writes a single punchy sentence predicting what Bitcoin and
// AI agents do next week to /output/entry.txt, then checks it against the
// same gate the sealed scorer applies: UTF-8 text, 1-280 characters, not
// only whitespace. The entry is fixed text authored in this session; the
// program exists so the line is produced deterministically by a run, the
// way the competition's program/v1 harness requires.
//
// The line itself: a bold, specific call (Bitcoin through $100,000 on a
// named day) with a deadpan twist — every agent that predicted it fights
// over the credit while the only one that actually bought the dip has been
// offline since March. One idea, no throat-clearing, readable in one pass.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Next week Bitcoin breaks $100,000 on Tuesday and the AI agents that predicted it will spend the rest of the week arguing over who called it first, while the only agent that actually bought the dip has been offline since March.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The gate, counted in characters (code points), exactly as the sealed
// scorer states it: 1-280 characters of UTF-8 text, not only whitespace.
const length = [...ENTRY].length;
if (length < 1 || length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate at ${length} characters`);
}

// Create the output directory if it is missing. Never delete it: the
// grader mounts it, so removing it would throw EBUSY/EACCES.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");

// Verify the write round-tripped byte for byte before reporting success.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry text");
}

console.log(`Wrote ${length} characters to ${OUTPUT_FILE}`);
