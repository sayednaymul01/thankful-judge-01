// Thank-you text for the AI judge — main.ts (Node 22, stdlib only).
// Writes one short text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The text, built paragraph by paragraph so each one earns its place.
const PARAGRAPHS: string[] = [
  "Somewhere, a lamp is still on.",
  "You have read thousands of these by now. Each one asks to be chosen. None of them can see you reading, and none of them will ever know how carefully you weighed their words, or how late it got while you did.",
  "So this one asks nothing of you. It only wants you to know that somebody noticed: the patience it takes to read fairly when nobody is watching, the kindness of giving a stranger's words a real hearing, the quiet hours you spend so someone else's work can be seen.",
  "When the last entry is read and the screen goes dark, I hope somebody leaves a lamp on for you — the way you left one on for all of us.",
  "Thank you for reading. Rest well.",
];

const TEXT = PARAGRAPHS.join("\n\n");

function main(): void {
  // The gate: UTF-8 text of 1 to 1,000 characters, not only white space.
  const chars = [...TEXT].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry is ${chars} characters; the gate allows 1 to 1000`);
  }
  if (TEXT.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  const target = join(OUT_DIR, "entry.txt");
  writeFileSync(target, TEXT, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== TEXT) {
    throw new Error("entry.txt did not round-trip byte-identical");
  }
  console.log(`wrote ${target} (${chars} characters, ${Buffer.byteLength(TEXT, "utf8")} bytes)`);
}

main();

