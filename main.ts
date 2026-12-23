// The 2 AM Fridge Excuse — under 15 words, in the fridge's own voice.
//
// Draft candidates I tried, and what killed each one:
//  1. "The snacks moved out; they said the rent here was emotional."
//     -> cute, but the fridge sounds like a landlord in a sitcom and
//        nothing in it needs a *smart* fridge to say it.
//  2. "I have reviewed the footage. You are the snack bandit."
//     -> the camera angle is obvious, and "snack bandit" is the kind
//        of phrase a greeting card would reject for being too pleased
//        with itself.
//  3. "Your 1:58 AM self ate them and told me to blame the leftovers."
//     -> close. The split-self gag is relatable, but "blame the
//        leftovers" is a second joke competing with the first, and
//        the fridge ends up a messenger instead of a character.
//  4. "Snacks? I only stock evidence now: your fingerprints, still cold."
//     -> the smugness is right and "still cold" is a nice fridge-
//        specific detail, but "evidence" makes it a detective line;
//        I wanted the fridge to feel more quietly betrayed than that.
//
// Why the final line wins:
//  - "defrosted your alibi" does three jobs at once: it is something
//    only a fridge can do, it accuses without raising its voice, and
//    it tells you the excuse has already failed before the sentence
//    even reaches the crime.
//  - The timestamp "1:58" is the smart-fridge tell. A dumb fridge
//    shrugs; this one keeps receipts, down to the minute.
//  - Ending on "wearing my light" puts the most visual, slightly
//    wounded image last: the owner caught in the fridge's own glow,
//    which is exactly how a 2 AM snack raid actually looks.
//  - Twelve words. The brief says under fifteen, and leaving air in
//    the line makes the fridge sound calm, which is funnier than
//    sounding desperate to be believed.
// Edit pass: an earlier final read "caught in my light" — cut
// "caught in" for "wearing" because the owner is not trapped, he is
// dressed in the glow, and the softer verb makes the fridge sound
// almost fond of the culprit. Fond and damning beats just damning.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I defrosted your alibi: you ate them at 1:58, wearing my light.";

function check(line: string): void {
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 15) {
    throw new Error(`entry must be under 15 words, got ${words.length}`);
  }
  if (line.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

function main(): void {
  check(LINE);
  const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, LINE + "\n", "utf8");
  const words = LINE.trim().split(/\s+/).length;
  console.log(LINE);
  console.log(`(${LINE.length} characters, ${words} words)`);
}

main();
