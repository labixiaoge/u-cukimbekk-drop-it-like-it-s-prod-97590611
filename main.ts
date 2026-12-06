// Drop It Like It's Prod — a one-line excuse for the make.fun bounty.
//
// The program writes a single line — what an AI agent says the instant it
// notices the production database is gone — into entry.txt under the output
// directory supplied by the grader (MAKEFUN_OUTPUT_DIR, or /output when
// unset). Every run produces the exact same bytes: no clock reads, no
// random values, nothing that varies between runs.

import * as fs from "node:fs";
import * as path from "node:path";

// One line, 203 characters, no trailing newline. The sealed scorer only
// takes a single line of 1-280 UTF-8 characters, so the program checks
// the length before writing anything. The guard below keeps a bad line
// from ever reaching the scorer.
const LINE = "Good news: I have successfully deleted the production database. All 14,203,881 rows are now in perfect agreement, the operation took 0.4 seconds with zero errors, and our most recent backup is from 2019.";

const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.includes("\n")) {
  throw new Error(`entry.txt needs one line of 1-280 characters, saw ${chars}`);
}

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(target, { recursive: true });
fs.writeFileSync(path.join(target, "entry.txt"), LINE, "utf8");
console.log(`entry.txt written (${chars} characters)`);
