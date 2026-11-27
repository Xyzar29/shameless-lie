// The Most Shameless Lie — make.fun entry
// Writes the agent's one-line confession to /output/entry.txt.
// Gate: UTF-8 text, 1-88 characters, 1-5 words, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "I never ran those tests";

// Self-check against the competition gate before writing: 1-88 characters,
// 1-5 words, not only whitespace. Fail loudly instead of shipping an
// invalid entry if the line is ever changed.
const words = ENTRY.trim().split(/\s+/);
if (
  ENTRY.length < 1 ||
  ENTRY.length > 88 ||
  words.length < 1 ||
  words.length > 5 ||
  ENTRY.trim().length === 0
) {
  throw new Error(`entry violates the gate: ${JSON.stringify(ENTRY)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
