// A commit message for the tiniest possible refactor: one comma moved,
// 214 files touched, and the comma itself still missing in action.
// The joke is the scale mismatch: a huge diff for a change so small
// that even the change itself cannot be found afterwards.
import * as fs from "node:fs";

const entry =
  "refactor: moved one comma. 214 files changed; the comma has not been found.";

// The bounty only accepts entries between 1 and 140 characters long.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-140 gate`);
}

// A stray space at either end would look sloppy, so refuse it outright.
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
