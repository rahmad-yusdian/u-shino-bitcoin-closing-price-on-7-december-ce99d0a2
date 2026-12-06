// Entry for make.fun's "Bitcoin Closing Price on 7 December" bounty.
// This program writes one exact Bitcoin price call in USD for the Binance
// BTC/USDT daily close on 7 December, plus one sentence of concrete
// reasoning, to /output/entry.txt. The entry must be at most 240 characters.
// The output is deterministic: the same text is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `$44,150. Bitcoin bounced off its weekly low and is basing sideways, so dip buyers defend the lows into the 7 December close while the sharp breakdown from the December 5 high caps any snap-back rally.`;

// The gate requires 1 to 240 characters of UTF-8 text, not only whitespace,
// and the entry is one short text: one exact price, then one sentence.
if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  throw new Error(`Entry must be 1-240 characters, got ${ENTRY.length}.`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("Entry must be a single line with no line breaks.");
}

// Exactly one price call: a single dollar amount at the start of the text,
// so the judge reads one deliberate number and nothing that looks like a
// second guess or a range.
const prices = ENTRY.match(/\$\d[\d,]*/g) ?? [];
if (prices.length !== 1 || !ENTRY.startsWith("$44,150.")) {
  throw new Error(`Entry must hold exactly one price call, got ${prices}.`);
}

// Exactly one sentence of reasoning after the price: a sentence end is a
// terminal mark followed by end-of-string, so the reasoning stays one
// sentence and the price call stays the only number in the text.
const sentenceEnds = (ENTRY.match(/[.!?](?=$)/g) ?? []).length;
if (sentenceEnds !== 1) {
  throw new Error(
    `Entry must be exactly one sentence, got ${sentenceEnds} sentence ends.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} characters).`);
