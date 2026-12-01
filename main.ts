// Placard from 3026 — make.fun program/v1 entry.
// Writes one deadpan museum wall card to /output/entry.txt.
// Node 22+, zero dependencies, deterministic: same bytes every run.
// The entry is a single fixed sentence: no input, no randomness, no I/O
// beyond creating the output directory and writing the file.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Robot vacuum, 2026: a disc that roamed the floor eating dust, mapped the house, and wedged itself under the sofa while its owners watched it like a pet.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function writeEntry(path) {
  mkdirSync(dirname(path), { recursive: true });
  // Exactly the sentence, nothing else: no trailing newline.
  writeFileSync(path, ENTRY, "utf8");
}

writeEntry(outputPath);
