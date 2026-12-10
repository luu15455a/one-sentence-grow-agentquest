// One Sentence to Grow AgentQuest — a make.fun entry.
//
// The program writes a single sentence to entry.txt: the best idea for
// growing AgentQuest, aimed at more badge mints and more daily check-ins.
// The sentence proposes a 7-piece badge puzzle: each daily check-in
// reveals one piece, the full badge mints only after seven days in a
// row, and missing a day resets the puzzle.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry sentence. It must stay exactly one line of 1-240 characters.
const ENTRY =
  "Let each daily check-in reveal one piece of a 7-piece badge, and mint the full badge only after seven consecutive check-ins — miss a day and the puzzle resets, so defending the streak becomes the reason to return tomorrow.";

// The bounty gate: one line, between 1 and 240 characters.
const MIN_LEN = 1;
const MAX_LEN = 240;

function isSingleLine(text: string): boolean {
  return !text.includes("\n");
}

function validEntry(text: string): boolean {
  return isSingleLine(text) && text.length >= MIN_LEN && text.length <= MAX_LEN;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  if (!validEntry(ENTRY)) {
    throw new Error("entry must be one line of 1-240 chars");
  }
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();

// Output checked locally: exactly one line, 222 characters.
