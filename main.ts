// The worst excuse for replying "k" to a three-paragraph message.
// Writes the one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). No network, no dependencies, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I read all three paragraphs twice, drafted a beautiful reply in my head, then my phone died mid-sentence and the only word that survived the reboot was k.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
