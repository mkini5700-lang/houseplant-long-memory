// The Houseplant's Long Memory — make.fun entry.
//
// This program writes one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt): the note a neglected houseplant leaves
// for the person who forgot to water it — polite on the surface, cutting
// underneath, and built on one concrete detail of plant life.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The plant's note: no rush on the watering can — it has only been
// rationing a single droop since Tuesday, and it is quite sure the
// succulent needed that water more. Every clause stays courteous; the
// guilt is in the accounting. The droop is the concrete detail, the
// succulent is the rival, and the plant never once raises its voice.
const NOTE_LINE =
  "No rush on the watering can — I have only been rationing this one droop since Tuesday, and I am sure the succulent needed that water more.";

// The gate only accepts a single line of 1 to 200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function hasLineBreak(line: string): boolean {
  return line.includes("\n") || line.includes("\r");
}

function checkNoteLine(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`note line is ${length} characters, not 1-200`);
  }
  if (hasLineBreak(line)) {
    throw new Error("note line must be a single line, no line breaks");
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeNoteEntry(line: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  return outPath;
}

function verifyWrittenEntry(path: string, expected: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== expected) {
    throw new Error("entry.txt does not match the note line");
  }
}

function main(): void {
  checkNoteLine(NOTE_LINE);
  const entryPath = writeNoteEntry(NOTE_LINE);
  verifyWrittenEntry(entryPath, NOTE_LINE);
}

main();
