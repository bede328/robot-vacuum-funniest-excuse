// The Robot Vacuum's Funniest Excuse — make.fun bounty entry.
// Writes one line (62 characters) to /output/entry.txt, no trailing newline.
// Contract: exactly the chosen line, UTF-8, 1-120 chars, zero newlines,
// so the file is byte-identical on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The dust in that corner unionized. I don't cross picket lines.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
