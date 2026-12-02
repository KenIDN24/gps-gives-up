// Where the GPS Finally Gives Up — entry program (Node 22, stdlib only).
// Writes the one line the GPS says out loud at the moment it gives up.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Turn left at the cow, you idiot—wait, there is no cow.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Guard: fail loudly if the written file ever breaks the sealed gate
// (UTF-8, 1–200 characters, one line, not only whitespace).
const written = readFileSync(outPath, "utf8");
if (
  written.length < 1 ||
  written.length > 200 ||
  written.includes("\n") ||
  written.trim().length === 0
) {
  throw new Error(`entry.txt violates the gate: ${written.length} chars`);
}
