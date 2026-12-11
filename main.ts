// One Line: The Moon's Review of Earth — entry program.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader's
// /output) and prints it. Node 22, standard library only, no network.
//
// The line: the Moon, after four billion years of pulling the tides, reviews
// the one species that finally stared back — now staring at smaller, brighter
// moons (phone screens) instead. Gate: 1–140 characters; this line is 136.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Four billion years of pulling your tides, and the species that finally stared back now spends nights staring at smaller, brighter moons.";

// Guard: the gate only takes 1–140 characters, and the file carries a
// trailing newline, so the sentence itself must stay under 140 characters.
if (SENTENCE.length < 1 || SENTENCE.length > 139) {
  throw new Error(`entry sentence is ${SENTENCE.length} characters`);
}

// The grader sets MAKEFUN_OUTPUT_DIR to its /output mount. Fall back to
// ./output when that directory is not writable (a plain local run).
function writeEntry(): void {
  const candidates = [process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "output"];
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "entry.txt"), SENTENCE + "\n", "utf8");
      return;
    } catch {
      // try the next candidate
    }
  }
  throw new Error("no writable output directory");
}

writeEntry();

console.log(SENTENCE);
