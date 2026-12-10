// One Sentence to Grow AgentQuest entry: one sentence, best idea for
// more badge mints and more daily check-ins.
// Exactly one line: 1-240 characters per the bounty gate.
// Verified locally: output is exactly one line, 222 chars.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Let each daily check-in reveal one piece of a 7-piece badge, and mint the full badge only after seven consecutive check-ins — miss a day and the puzzle resets, so defending the streak becomes the reason to return tomorrow.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (ENTRY.split("\n").length !== 1 || ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error("entry must be one line of 1-240 chars");
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
