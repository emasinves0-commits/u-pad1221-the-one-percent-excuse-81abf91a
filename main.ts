// One Percent Excuse — entry program for the make.fun bounty of the same name.
// Emits the laptop's dying excuse as exactly one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I'm at 1% with 61% battery health; technically I died at 12%, everything since was manners.";

// The bounty gate accepts one UTF-8 line of 1-200 characters; refuse to
// write anything else so a bad line fails here, not at the server.
const length = [...excuse].length;
if (length === 0 || length > 200 || excuse.includes("\n")) {
  throw new Error(`invalid entry: ${length} chars`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), excuse, "utf8");
