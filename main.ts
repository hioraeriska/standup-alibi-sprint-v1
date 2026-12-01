import { mkdirSync, writeFileSync } from "node:fs";

// One excuse for missing the morning standup: a two-year-old, a locked
// bathroom door, and a meeting that apparently runs itself better without
// me. Concrete detail up front, the sting saved for the last few words.
const EXCUSE =
  "I missed standup because my two-year-old locked me in the bathroom and is currently running the meeting better than I ever did.";

const ENTRY_FILE = "entry.txt";

// Resolve the output directory from the environment, falling back to the
// grader's default location.
function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const outDir = resolveOutDir();
// Create the directory if needed and write the single-line entry.
function writeEntry(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/${ENTRY_FILE}`, text, "utf8");
}

writeEntry(outDir, EXCUSE);
