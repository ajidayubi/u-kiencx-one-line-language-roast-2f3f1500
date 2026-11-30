import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of Bash (one sentence, under 160 characters). The joke:
// a Bash script ran flawlessly for a year until a filename with spaces in
// it arrived, and word splitting turned production into a cautionary tale.
// Bash is named outright, the quirk (spaces in filenames) is one every
// shell writer recognises on sight, and the punch lands in the last words.
const LINE =
  "My Bash script ran flawlessly for a year — then someone named a file 'My Report (final).pdf' and production became a cautionary tale.";

// The gate also rejects a line that is only whitespace, so guard the
// edges too: a leading or trailing space would still pass the length
// check but would not be the clean one-line text the judge is shown.
if (
  LINE.length < 1 ||
  LINE.length > 160 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n")
) {
  throw new Error(`entry must be one line of 1-160 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
