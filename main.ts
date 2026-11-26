// Rename the Planet — one funny line, written to /output/entry.txt.
// Deterministic: same line on every run, no network, no file reads.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Rename Jupiter 'Middle Management': enormous, impossible to ignore, and its only job in 300 years is one storm that never ends.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
