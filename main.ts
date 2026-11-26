import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Sorry, I heard 'turn on the lights' as 'turn on my will to live' — Unable to comply.";

function writeAndVerify(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY, "utf8");
  const written = readFileSync(outputPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("Self-check failed: written content does not match entry constant");
  }
  console.error(`Self-check passed. Character count: ${ENTRY.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeAndVerify(outputDir);