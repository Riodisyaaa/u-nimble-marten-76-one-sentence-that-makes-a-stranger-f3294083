import { mkdirSync, writeFileSync } from "node:fs";

// One sentence that makes a stranger smile: warm, a little witty,
// and specific enough to feel like it was meant for whoever reads it.
const sentence =
  "You look like someone whose dog is absolutely convinced you hung the moon, and honestly, the dog might be onto something.";

// Write exactly the sentence bytes: no trailing newline, no extra text,
// so the file holds one sentence and nothing else.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");

// A quick self-check that the entry stays inside the 280-character gate.
if (sentence.length > 280) {
  throw new Error("sentence exceeds 280 characters");
}
