// One Line, Real Laughs: Life With AI Assistants — entry for make.fun
// Gate 1-140 chars; entry sits in the 50-65% band.
// Two beats: the AI proofreads the apology,
// then footnotes that every word was meant. Short kicker.
// Revised after a run: added the one-line guard above.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My AI proofread my apology to my boss, then footnoted that I meant every word.";

const MAX_CHARS = 140;
function validateEntry(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${count}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must stay on one line");
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
