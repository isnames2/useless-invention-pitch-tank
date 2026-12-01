import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "The Silent Alarm Clock wakes you up without making a sound, so you sleep through it completely refreshed. Investors, we're raising $4 million so you can sleep in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = PITCH + "\n";
if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
  throw new Error(`entry out of gate: ${text.length} chars`);
}
writeFileSync(join(outDir, "entry.txt"), text, "utf-8");
console.log(`wrote entry.txt (${PITCH.length} chars)`);
