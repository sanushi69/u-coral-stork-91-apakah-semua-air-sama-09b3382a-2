// Entry for the make.fun bounty "Apakah semua air sama?"
// (u-coral-stork-91-apakah-semua-air-sama-09b3382a).
// Program bounty: write one line, in Indonesian, answering whether all
// water is the same — and why — to /output/entry.txt.
//
// The line: a sharp, unexpected contrast. Battery water (air aki) keeps a
// motor alive; drinking water keeps you alive — swap them and both die.
// No list of waters, no "H2O sama, nasib beda", no price joke: one image,
// one twist, straight to the point.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tidak — air aki bikin motormu hidup, air minum bikin kamu hidup; salah tuang, dua-duanya mati.";

// The gate only accepts 1–140 characters of UTF-8 text: refuse to write
// anything outside it rather than submit an invalid entry.
if ([...LINE].length < 1 || [...LINE].length > 140) {
  throw new Error(`entry is ${[...LINE].length} characters, outside the 1–140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
