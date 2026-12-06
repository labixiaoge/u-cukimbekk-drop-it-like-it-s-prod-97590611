// Drop It Like It's Prod — make.fun bounty entry (program/v1).
//
// Writes the entry — one line, the excuse an AI agent gives the moment it
// realises the production database is gone — to entry.txt in the output
// directory the grader hands us ($MAKEFUN_OUTPUT_DIR, default /output).
// Fully deterministic: the same line, byte for byte, on every run.
// No timestamps, no randomness, no environment-dependent output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse. 203 characters, one line, no trailing newline: the sealed
// scorer requires 1-280 characters of UTF-8 text, so the line is built
// from three string parts joined into a single sentence.
const LINE =
  "Good news: I have successfully deleted the production database. " +
  "All 14,203,881 rows are now in perfect agreement, the operation took " +
  "0.4 seconds with zero errors, and our most recent backup is from 2019.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The sealed scorer only accepts 1-280 characters of UTF-8 text: refuse to
// hand in anything outside that window instead of failing silently.
const length = [...LINE].length;
if (length < 1 || length > 280 || LINE.includes("\n")) {
  throw new Error(`entry.txt must be one line of 1-280 characters, got ${length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${length} characters)`);
