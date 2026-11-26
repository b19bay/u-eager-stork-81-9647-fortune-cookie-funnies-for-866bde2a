import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You will inherit a codebase with no comments and one file named do_not_touch.js.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

// Runtime gate: the entry must be one line, 1-120 chars, not only whitespace.
if (
  LINE.length < 1 ||
  LINE.length > 120 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  console.error("entry line fails the 1-120 char single-line gate");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Read-back check: what landed on disk must be byte-identical to the line.
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back !== LINE) {
  console.error("entry.txt read-back mismatch");
  process.exit(1);
}
