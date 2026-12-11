// One-line joke entry: "Phone Dies at 1%"
// Bounty: u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29
//
// The joke: at 1% battery the phone puts on a farewell tour — one last
// photo, one last text — then dies mid-sentence, a drama queen expiring
// two feet from its charger.
//
// What this program does:
//   1. Holds the single joke line as a constant.
//   2. Self-checks it against the bounty rules (one line, 1-140 chars,
//      not blank) so a bad line fails loudly instead of being submitted.
//   3. Writes the line as plain text to entry.txt in the output dir.
//   4. Prints one confirmation line to stdout.
//
// The output file and the stdout line are the program's whole contract;
// the joke text itself is never altered by the checks below.
import { mkdirSync, writeFileSync } from "node:fs";

// --- The entry ---------------------------------------------------------
// A phone at 1%, staging its dramatic farewell two feet from the charger.
const JOKE_LINE =
  "At 1%, my phone began its farewell tour — one last photo, one last text — then died mid-sentence, a drama queen two feet from its charger.";

// --- Bounty rules, as named limits -------------------------------------
// A one-line entry must be a single line of 1-140 characters, and it
// must contain something more than white space.
const MIN_CHARS = 1;
const MAX_CHARS = 140;
const OUTPUT_FILE = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";

// --- Self-checks -------------------------------------------------------
// Length gate: too short or too long, and the entry is rejected here.
const lineLength = JOKE_LINE.length;
if (lineLength < MIN_CHARS || lineLength > MAX_CHARS) {
  throw new Error(
    `entry is ${lineLength} chars, must be ${MIN_CHARS}-${MAX_CHARS}`,
  );
}

// Blank gate: a line of only white space is not an entry.
if (JOKE_LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

// One-line gate: no embedded newline may sneak into the entry.
if (JOKE_LINE.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

// --- Write the entry ---------------------------------------------------
// The output directory comes from the harness when it is set, and falls
// back to /output so the program also runs standalone.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/${OUTPUT_FILE}`, JOKE_LINE, "utf8");

// --- Confirm -----------------------------------------------------------
console.log(`wrote ${lineLength} chars to ${outputDir}/${OUTPUT_FILE}`);
