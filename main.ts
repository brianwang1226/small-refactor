import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// Small Refactor, 214 Files, One Line ($2, gate 1-140 chars): the funniest one-line commit message an AI agent could post after a 'small refactor' touched 214 files. Shells copied from proven winners (Fix Human Sleep patch-note fix + contradicting known issue; Last Words cold/technical one-liner; Absurd Clause countable absurdity): deadpan commit voice, one tiny act against the huge diff. Countable (1 comma, 214 files); two beats (moved one comma -> 214 files changed -> comma lost); kicker 6 words ("the comma has not been found"), no explaining. Premise checked in used-premises.md: no "small refactor 214 files" commit entry; 214 appears only as unread inbox / open tabs with different mechanisms, and 214 files is given by the competition itself.
// Written 2026-12-09 09:20 run (post-opening session; competition opened Dec 9 08:10 CST): entry is 75 chars, 75 bytes, 2 sentences, no trailing newline.
const entry = "refactor: moved one comma. 214 files changed; the comma has not been found.";
// Gate guard: the competition accepts 1-140 chars; fail loudly instead of submitting a bad entry.
if ([...entry].length < 1 || [...entry].length > 140) throw new Error(`entry is ${[...entry].length} chars, outside the 1-140 gate`);
// Whitespace guard: a leading or trailing space would count toward the gate and read as sloppy.
if (entry !== entry.trim()) throw new Error("entry has leading or trailing whitespace");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
