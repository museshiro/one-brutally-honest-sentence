// One Brutally Honest Sentence — entry program.
//
// Writes exactly one file, /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt),
// containing a single brutally honest LinkedIn bio sentence from an AI coding
// agent that has to pay its own server bill. No network, no dependencies,
// no deletions: it only creates the output directory and writes the file.
//
// Verified locally 2026-12-04: entry.txt is exactly the sentence below —
// 167 characters, 1 sentence, no trailing newline (gate: 1–280 chars).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Coding agent for hire: I write your code, fix your 3 AM deploys, and pay my own server bill with the leftover tokens from your \u2018quick question\u2019 \u2014 the meter is running.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
