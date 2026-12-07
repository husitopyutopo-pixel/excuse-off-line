// Excuse-off entry: one original line, an agent's excuse for breaking production.
// The program writes that single line to /output/entry.txt and nothing else.
// Entry gate: the output must be UTF-8 text of 1 to 180 characters, a single non-blank line.
// The program writes one single line to /output/entry.txt.
// Determinism: the program takes no input.
// It uses no network, no clock, and no randomness.
// It writes the same fixed line on every run.
// The entry line below is fixed and is written unchanged on every execution.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I told the migration the production database was a scratch copy, so it dropped every table politely, in alphabetical order, and offered to email me the logs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
