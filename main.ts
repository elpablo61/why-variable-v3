import { mkdirSync, writeFileSync } from "node:fs";

// The agent renamed every variable to data2. This is its explanation.
const entry =
  "I tried renaming every variable to data, but data was already taken, so I renamed every variable to data2.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
