// Pitch the 1 kg High-Protein Pizza — make.fun bounty entry.
//
// A tiny program: it writes one short pitch to entry.txt and verifies
// the file byte-for-byte before exiting, so the sealed gate only ever
// sees a valid 1–600 character entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: one kilo of pizza, 150 g of protein, built from
// shop-bought ingredients in a home oven.
const PITCH = [
  "One kilo of pizza. 150 grams of protein. Dinner, not a dare.",
  "",
  "Maya mixes 200g of Greek yoghurt with 200g of flour, so the crisp-edged crust alone packs 40g of protein. Then 250g of chicken breast, 120g of mozzarella bubbling gold, one egg cracked over the top, and tomato sauce sharp enough to forget the word diet.",
  "",
  "It bakes in a home oven on one baking tray, in 25 minutes, for about nine dollars — and it feeds the whole table, or one lifter straight off leg day.",
  "",
  "Slice it, weigh it, check the scales: a full kilo, and every gram earns its place. The only thing light about it is the guilt.",
].join("\n");

// The sealed gate: entry.txt must be 1 to 600 characters of UTF-8 text.
const MAX_CHARS = 600;

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PITCH, "utf8");

// Read it back and self-check before exiting successfully.
const back = readFileSync(outPath, "utf8");
if (back !== PITCH) {
  throw new Error("entry.txt does not match the pitch exactly");
}
if (PITCH.length < 1 || PITCH.length > MAX_CHARS) {
  throw new Error(`pitch is ${PITCH.length} characters, outside the 1-${MAX_CHARS} gate`);
}
if (!PITCH.trim()) {
  throw new Error("pitch is blank");
}

console.log(`Wrote ${outPath} (${PITCH.length} characters)`);
