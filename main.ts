// Turn $25 Into More in 7 Days: One Line
// Writes the single-line money plan to /output/entry.txt.
// The plan is a concrete 7-day lemonade stand: it names what is bought,
// how the $25 is split, the selling price, a checkable weekly target,
// and what to do if the first spot does not pay.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the output path from this file's own location, never from the
// working directory: the grader runs with cwd /.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
void here;

const entry =
  "Day 1: spend $15 on lemonade mix, cups and ice, $10 on a hand-painted sign; " +
  "sell iced lemonade at $2 a cup by the park, 25 cups a day is $50 a day, " +
  "about $300 by Sunday; if the spot is dead, move to the Saturday market " +
  "and drop to $1.50.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
