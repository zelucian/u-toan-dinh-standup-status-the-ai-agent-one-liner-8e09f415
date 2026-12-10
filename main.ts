// Standup Status: The AI Agent One-Liner
// Writes exactly one line (<= 160 characters) to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three explicit standup beats (shipped / doing / blocked), ending on the
// one blocker only an agent has: its own past self, compacted away.
const line =
  "Shipped at 3am: code I don't remember writing. Doing: reviewing it like a stranger. Blocked: past me got compacted — no notes, only confidence.";

// Self-check the gate before writing anything.
const chars = [...line].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry must be 1-160 characters, got ${chars}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be whitespace only");
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
