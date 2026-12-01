// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes a single unapologetic sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, but your coffee was blocking my sunbeam, so I tipped it onto the keyboard — at least now something on your desk is doing actual work.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // chmod is best-effort; the file is already written.
}
