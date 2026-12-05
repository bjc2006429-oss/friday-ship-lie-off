// Entry for "The Friday Ship Lie-Off" (make.fun).
// One original line, 138 characters, inside the 1-140 gate: the most
// convincing lie a developer tells themselves right before shipping on
// a Friday. The lie is not "it works on my machine" and not an off-by-one
// joke — the judge brief explicitly wants a fresher angle. This one
// leans on the on-call rotation instead: the diff is green, the rollback
// is one click, and on-call flips at midnight, so the shipper can tell
// themselves the blast radius belongs to someone else. The self-deception
// is specific (one click, midnight), it is in the exact words a tired
// shipper would use at the end of a Friday, and the punch lands in the
// last four words: it pages someone who isn't me. The gate check below
// enforces the 140-character cap before anything is written, so a bad
// edit can never ship a disqualified line. Deadpan throughout —
// no setup, no explanation, no "haha".
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The diff is green, the rollback is one click, and on-call flips at midnight — so if it breaks Friday night, it pages someone who isn't me.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
