// Left on Read, One Sentence: Your Funniest Excuse
// Guard: exactly one sentence, no links or handles, under 240 characters.
// Writes a single-sentence excuse to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I read it, wrote three replies in my head, rejected all of them for sounding weird, and then panicked so long that replying now felt like a sequel.";

if (excuse.trim().length === 0) {
  throw new Error("entry must not be empty");
}
if (excuse.length > 240) {
  throw new Error(`entry is ${excuse.length} characters, over the 240 limit`);
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");

console.log(`wrote ${excuse.length} characters to ${join(outputDir, "entry.txt")}`);
