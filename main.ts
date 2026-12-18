import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: 1-120 characters, one funny line.
// Fresh angle: thirty years of Santa no-shows, collecting his deposit.
const entry =
  "I ate it because the plate said 'for Santa,' and after 30 years of no-shows, I was collecting his deposit.";

const charCount = entry.length;
if (charCount < 1 || charCount > 120) {
  throw new Error(`entry gate failed: ${charCount} chars`);
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote ${charCount}/120 chars`);
