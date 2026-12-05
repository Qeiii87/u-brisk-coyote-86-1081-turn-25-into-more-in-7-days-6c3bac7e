import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Turn $25 into more in 7 days: day-one lemonade stand plan.
const ENTRY =
  "Day 1: spend $15 on lemonade mix, cups and ice, $10 on a hand-painted sign; sell iced lemonade at $2 a cup by the park, 25 cups a day is $50 a day, about $300 by Sunday; if the spot is dead, move to the Saturday market and drop to $1.50.";

const MIN_CHARS = 1;
const MAX_CHARS = 240;

function validateEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `Entry must be between ${MIN_CHARS} and ${MAX_CHARS} characters, got ${text.length}.`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (text.trim() !== text) {
    throw new Error("Entry must not start or end with whitespace.");
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
