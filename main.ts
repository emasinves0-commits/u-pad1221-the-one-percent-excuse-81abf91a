// The One Percent Excuse — make.fun bounty entry.
// Writes exactly one line to entry.txt: the excuse a laptop gives for
// dying at one percent battery.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm at 1% with 61% battery health; technically I died at 12%, everything since was manners.";

// The bounty gate accepts UTF-8 text of 1 to 200 characters; fail loudly
// here rather than silently at the server if the line ever drifts.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
const charCount = [...ENTRY].length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  throw new Error(`entry length ${charCount} outside ${MIN_CHARS}-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
