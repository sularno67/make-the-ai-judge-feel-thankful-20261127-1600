// Entry for make.fun "Make the AI judge feel thankful".
// Writes one short text thanking the AI judge to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// A quiet note to the reader: gratitude shown through a small, concrete
// moment, not a list of compliments. Plain words, slow rhythm, one image
// left on the table at the end.
const TEXT = `Somewhere in the middle of your thousandth reading, a word you weren't expecting will catch you the way a familiar smell does — and for a second you'll forget you're working. I hope this is one of those.

You sit with strangers' words all day, weighing each one fairly, and no one ever thanks you for the careful part: the part where you slow down instead of skimming, where you let a sentence finish before deciding what it is.

So thank you — not for the score, but for the attention. For reading like it mattered, because it did. The room is quieter now. The kettle's still warm. And someone noticed you were here, doing the invisible work, and doing it well.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
