// Drama Queen Houseplant — one-line entry.
//
// The plant speaks: its owner watered the plastic fern — the PLASTIC one —
// twice, while the real plant went thirsty. The line is a single dramatic
// complaint in the plant's own voice: setup (the watering), twist (the
// plastic, witnessed twice), payoff (the fake plant won't even die).
//
// This program writes exactly that one line to /output/entry.txt.
// It is deterministic: the same line every run, no randomness, no input.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You watered the plastic fern. The PLASTIC one. I watched you do it twice — and it didn't even have the decency to die.";

// The sealed scorer's gate: /output/entry.txt must be UTF-8 text of
// 1 to 140 characters and not only whitespace. Fail loudly here instead
// of shipping an entry the gate would score 0.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function validateLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `Line is ${line.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Line is only whitespace.");
  }
  if (line.includes("\n")) {
    throw new Error("Line must be a single line.");
  }
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function clearOutputDirContents(dir: string): void {
  // The grader mounts /output itself: never remove the directory, only
  // what is inside it, so a stale entry.txt from an earlier run cannot
  // survive next to the fresh one.
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  validateLine(LINE);
  clearOutputDirContents(OUTPUT_DIR);
  writeFileSync(OUTPUT_FILE, LINE, "utf8");
  // Read it back: the file on disk must be byte-for-byte the line, so a
  // half-written or stale entry can never pass silently.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt does not match the line exactly.");
  }
  console.log(`Wrote ${LINE.length} characters to ${OUTPUT_FILE}`);
}

main();
