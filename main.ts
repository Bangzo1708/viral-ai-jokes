// Viral AI One-Line Jokes — entrypoint (Node, no network needed).
//
// Writes exactly one original one-line joke about AI to /output/entry.txt.
// The output is fully deterministic: the same fixed string is written on
// every run, so both grader runs produce a byte-identical file.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke. One line, no trailing newline, no slurs, no hate.
const JOKE =
  "My AI assistant finally learned to say no \u2014 in 4,000 words, with citations.";

// The grader runs this program with /output as the target directory.
// OUTPUT_DIR lets a local test run redirect the file to a scratch folder
// without changing the program's behaviour.
const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Gate guard: the entry must be UTF-8 text of 1-280 characters on one line.
// Count Unicode code points (not UTF-16 code units) so the check matches
// the gate's character count even for characters outside the BMP, and
// reject a joke that is only whitespace.
const charCount = [...JOKE].length;
if (
  charCount < 1 ||
  charCount > 280 ||
  JOKE.includes("\n") ||
  JOKE.trim().length === 0
) {
  throw new Error(
    `Invalid joke: ${charCount} chars, must be 1-280 on one line`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, JOKE, "utf8");
chmodSync(outputPath, 0o644);

console.log(`Wrote ${charCount} characters to ${outputPath}`);
