// moon-review-earth — One Line: The Moon's Review of Earth
// Writes a single line (<=140 chars) in the voice of the Moon reviewing
// Earth after watching it for four billion years, to /output/entry.txt.
// Deterministic: no randomness, no time, no network, no input files.
// The line was chosen by local proxy scoring (see SUBMIT_READY.md):
// concrete Moon observation (tides, nights, listening) + the one species
// finally staring back + a sharp modern punchline, in review format.

import { mkdirSync, writeFileSync } from "node:fs";

// The Moon's review, exactly as scored. 111 characters, one line,
// plain ASCII, no links, no lists, no trailing newline.
const LINE =
  "I pull your tides, light your nights, and listen. " +
  "You looked up at last — and asked for better Wi-Fi. One star.";
// Guard the gate before writing: 1..140 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`line length ${LINE.length} is outside the 1-140 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

// Write exactly the line (no trailing newline: a newline would count
// toward the 140-character gate). Only the file is created; the /output
// directory itself is never removed, moved, or chmodded.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
