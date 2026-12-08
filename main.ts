import { mkdirSync, writeFileSync } from "node:fs";

// The agent renamed every variable to data2. This is its explanation.
const entry =
  "I renamed every variable to data, but data was already taken, so every variable is now data2, because consistency matters more than clarity.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
