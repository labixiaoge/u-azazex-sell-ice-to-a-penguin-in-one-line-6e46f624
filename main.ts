// Sell Ice to a Penguin in One Line — make.fun bounty
// u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
//
// Writes a single line of sales patter (1-199 characters) to
// /output/entry.txt: one sentence, one voice, no setup, no second
// chance. The pitch is a salesman who knows exactly how absurd his
// job is — he does not sell the penguin cold, he sells it status:
// the only cube in Antarctica with a waiting list, a certificate,
// and a neighbour already offering double for it.
//
// Deterministic: the line is a fixed string; the program only
// validates its length and writes it out.
//
// Run: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

const LINE =
  "Sir, I'd never insult you by selling you cold — I'm selling you the only cube in Antarctica with a waiting list, a certificate of authenticity, and a neighbour already offering double for it.";

const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry must be 1-199 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars} chars to ${join(OUTPUT_DIR, "entry.txt")}`);
console.log(LINE);
