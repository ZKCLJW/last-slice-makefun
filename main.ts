// Last Slice, One Line — entry program.
//
// Writes exactly one line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Node standard library only; offline; deterministic.
//
// The line is the whole entry. It is spoken by the last slice of pizza
// left in the box after everyone else has gone: the fridge light keeps
// blinking on for other people, the lid has been its sky for six hours,
// and instead of going cold it has settled in and claimed tenure.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Keep it a single line of 1..140 characters:
// the gate rejects anything else, so check the count before changing it.
const TEXT =
  "The fridge light has blinked on for everyone but me — six hours under this lid and I haven't gone cold, I've got tenure.";

const MAX_CHARS = 140;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > MAX_CHARS) {
    throw new Error(
      `entry.txt must be 1..${MAX_CHARS} characters, got ${points}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry.txt must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
