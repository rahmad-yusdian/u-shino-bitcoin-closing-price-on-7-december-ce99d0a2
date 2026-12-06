// Bitcoin Closing Price on 7 December — one exact price call plus one
// sentence of reasoning, written to /output/entry.txt. Nothing else goes in.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call = "$44,150. Bitcoin bounced off its weekly low and is basing sideways, so dip buyers defend the lows into the 7 December close while the sharp breakdown from the December 5 high caps any snap-back rally.";
const limit = 240;

if (call.length > limit) throw new Error(`call is ${call.length} chars, over the ${limit} limit`);
if (call.includes("\n")) throw new Error("call must be a single line");
if ((call.match(/\$/g) || []).length !== 1) throw new Error("call must name exactly one price");
if (!/^\$\d[\d,]*\. [A-Z]/.test(call)) throw new Error("call must start with one dollar price, then the reasoning sentence, so the judge reads one deliberate number");
if (!call.endsWith(".")) throw new Error("reasoning must end with a full stop");

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), call);
console.log(`wrote ${call.length} characters to entry.txt`);
