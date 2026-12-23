// Unsent-text sentence — draft candidates considered in this session:
//
// 1. "I miss you and I wish things had gone differently between us."
//    Rejected: generic greeting-card regret; no concrete moment, and
//    nobody actually texts like that at 1 a.m.
// 2. "I still drive past your street on purpose and then pretend the
//    song made me sad, not the house."
//    Rejected: a real image, but it reads as a caption about a text
//    rather than the text itself, which the brief asks for.
// 3. "Please tell me I didn't ruin the best thing that ever happened
//    to me by being too proud to say sorry first."
//    Rejected: melodrama; the reader admires it instead of recognising
//    themselves in it.
// 4. Final below. Edit reasoning: the quoted draft inside the sentence
//    is the actual unsent text; "eleven times" is the specific,
//    slightly embarrassing count a real person would confess; deleting
//    it over fear of "seeing the answer in writing" (edit pass:
//    "seeing" is what you do to a reply you dread opening) names the
//    exact cowardice
//    readers recognise. One sentence only — the inner question mark is
//    inside quotes, the sentence itself ends once. Kept under 160
//    characters even though this brief sets no explicit cap.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 160;

const line =
  "I typed 'are we okay?' eleven times last night and deleted it every time because I was scared of seeing the answer in writing.";

if (line.length === 0 || line.length > LIMIT) {
  throw new Error(`entry must be 1-${LIMIT} characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}
if (line !== line.trim()) {
  throw new Error("entry must not have surrounding whitespace");
}
// One sentence: exactly one sentence-ending mark outside the quoted draft.
const outsideQuotes = line.replace(/'[^']*'/g, "");
const endings = outsideQuotes.match(/[.!?]/g) ?? [];
if (endings.length !== 1 || !line.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(`${line.length}/${LIMIT} chars -> ${outputPath}`);
console.log(line);
