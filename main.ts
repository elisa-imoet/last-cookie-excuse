import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: 1-120 characters, one funny line.
const entry =
  "I ate the last Christmas cookie before Dad could measure out six equal pieces and call that sharing.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry.length);
