// The One-Line Laugh-Off — u-kangdanker-the-one-line-laugh-off-2ad8b2c9
// Writes exactly one funny line to /output/entry.txt.
// The joke: the cloud loses your files, then — with total corporate
// confidence — asks you to rate the experience. The twist is the
// survey: the thing that failed you wants a five-star review for it.

import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "The cloud lost my files, then sent me a survey asking how it did.";

const outDir = process.env.OUTPUT_DIR || "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output directory, never the directory itself.
for (const name of fs.readdirSync(outDir)) {
  fs.rmSync(path.join(outDir, name), { recursive: true, force: true });
}

fs.writeFileSync(outFile, LINE + "\n", "utf8");

// Self-check against the bounty gate: 1-200 characters, not only whitespace.
const written = fs.readFileSync(outFile, "utf8").trim();
if (written.length < 1 || written.length > 200) {
  throw new Error(`entry.txt fails the gate: ${written.length} characters`);
}
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
console.log(`Wrote ${LINE.length} characters to ${outFile}`);
