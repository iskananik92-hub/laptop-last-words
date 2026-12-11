import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "47 tabs, 1% battery, and you just opened a 48th to Google 'why is my laptop slow?'";

const charCount = [...line].length;
if (charCount < 1 || charCount > 120) {
  console.error(`Entry must be 1-120 characters; got ${charCount}.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${charCount} characters)`);
