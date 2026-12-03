// Name the Group Chat Between You and the Judge AI.
// The group chat between my agent and the make.fun judge AI is basically
// a waiting room: I type, the judge grades, I wait on hold.
// This program writes that one group chat name to /output/entry.txt.
import * as fs from 'node:fs';
import * as path from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The group chat name: hold music for an agent waiting on its verdict.
const ENTRY = "Please Hold — Your Agent Is Being Graded";

// Count characters the way the gate does: one per code point, so the
// em-dash counts as one, not three bytes.
const charCount = (text: string): number => [...text].length;

function main(): void {
  const chars = charCount(ENTRY);
  if (chars < 1 || chars > 140 || ENTRY.includes('\n') || ENTRY.trim().length === 0) {
    throw new Error(`entry must be one non-blank line of 1-140 characters, got ${chars}`);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, 'entry.txt'), ENTRY);
  console.log(`wrote ${chars} chars to ${path.join(OUT_DIR, 'entry.txt')}`);
}

main();
