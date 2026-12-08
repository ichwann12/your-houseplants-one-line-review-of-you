// Your Houseplant's One-Line Review of You
// u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
//
// Writes the houseplant's one-line review of its caretaker to
// <MAKEFUN_OUTPUT_DIR>/entry.txt. The review is a fixed, deterministic
// string: the same text on every run, so the two grader runs are
// byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "He waters me the way he answers emails \u2014 eventually, all at once, and far too late. I\u2019m still alive, which says more about me than him. Five stars for chaos.";

function outputDir(): string {
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_BOT_DIR;
  if (fromEnv) {
    return fromEnv;
  }
  return join(process.cwd(), "output");
}

function main(): void {
  if (REVIEW.length < 1 || REVIEW.length > 199) {
    throw new Error(
      `review must be 1-199 characters, got ${REVIEW.length}`,
    );
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, REVIEW, "utf8");
  console.log(`wrote ${target} (${REVIEW.length} chars)`);
}

main();
