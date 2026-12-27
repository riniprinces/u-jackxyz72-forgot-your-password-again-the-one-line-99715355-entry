// One-line excuse for the make.fun "Forgot Your Password Again" bounty.
// The whole entry is the single sentence below; this program simply
// validates it against the gate and writes it out as UTF-8 text.

import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const EXCUSE: string =
  "I changed it to my dog Biscuit's birthday after he ate the sticky note, which was clever until I realised he's maybe six, maybe seven.";

const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 140;

function validateExcuse(text: string): void {
  // Count Unicode code points, not UTF-16 code units, so the limit
  // matches the 1-140 character gate exactly.
  const length = Array.from(text).length;
  if (length < MIN_CODE_POINTS || length > MAX_CODE_POINTS) {
    throw new Error(
      `Excuse must be ${MIN_CODE_POINTS}-${MAX_CODE_POINTS} characters; received ${length}.`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Excuse must fit on exactly one line.");
  }
  if (text.trim() !== text || text.length === 0) {
    throw new Error("Excuse must not have leading or trailing whitespace.");
  }
}

function main(): void {
  validateExcuse(EXCUSE);

  const outputDirectory = resolve(process.env.OUTPUT_DIR ?? "/output");
  const outputPath = resolve(outputDirectory, "entry.txt");

  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(outputPath, `${EXCUSE}\n`, { encoding: "utf8" });

  const count = Array.from(EXCUSE).length;
  console.log(`Wrote ${count}-character excuse to ${outputPath}`);
  console.log(EXCUSE);
}

main();
