// Phone Dies at 1%: One-Line Joke entry for
// u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.
// The program writes one joke as plain text to /output/entry.txt:
// 1-140 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

// The moment: at 1% the phone begins its farewell tour — one last photo,
// one last text — then dies mid-sentence, a drama queen with the charger
// in sight.
const ENTRY =
  "At 1%, my phone began its farewell tour — one last photo, one last text — then died mid-sentence, a drama queen two feet from its charger.";

// Gate self-check (mirrors the sealed scorer): 1-140 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-140`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
