import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line of direct speech said out loud in a room full of people,
// immediately regretted. Context is one short sentence; the quoted
// line carries the moment. Total must stay within 140 characters.
const entry =
  "Everyone was nodding at the new plan. I said, 'Wait \u2014 did anyone actually read this?'";

// The gate requires 1-140 characters, not only whitespace.
if ([...entry].length < 1 || [...entry].length > 140 || !entry.trim()) {
  throw new Error(`entry is ${[...entry].length} characters; must be 1-140`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
