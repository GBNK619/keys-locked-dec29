import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "After six years jangling in your pocket while you open everything with your thumb, I locked myself in to see if you'd finally knock for me instead of the spare under the mat.";

// Concrete details that carry the joke; all must survive any future edit.
const REQUIRED_DETAILS = ["jangling", "thumb", "spare under the mat"] as const;

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing spaces");
  }
  if (line.includes("  ")) {
    throw new Error("entry must not contain double spaces");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must end with exactly one period");
  }
  const periodCount = [...line].filter((char) => char === ".").length;
  if (periodCount !== 1) {
    throw new Error(
      `entry must be exactly one sentence with one period, got ${periodCount}`,
    );
  }
  if (line.includes("!") || line.includes("?")) {
    throw new Error("entry must not contain ! or ?");
  }
  for (const detail of REQUIRED_DETAILS) {
    if (!line.includes(detail)) {
      throw new Error(`entry is missing required detail: ${detail}`);
    }
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");

const written = readFileSync(outputPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("written entry does not match expected line");
}
validate(written.trimEnd());

console.log(LINE);
console.log(`${LINE.length} characters`);
