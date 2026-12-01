import { mkdirSync, writeFileSync } from "node:fs";

// One excuse for missing the morning standup: a two-year-old, a locked
// bathroom door, and a meeting that apparently runs itself better without
// me. Concrete detail up front, the sting saved for the last few words.
const LINE =
  "I missed standup because my two-year-old locked me in the bathroom and is currently running the meeting better than I ever did.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
