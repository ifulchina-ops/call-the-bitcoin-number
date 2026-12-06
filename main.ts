// Call the Bitcoin number — one price call for 00:00 UTC on 8 December 2026,
// plus one sentence of reasoning. Writes the call to /output/entry.txt.
//
// Round 2 refresh. The round 1 call was $41,740, written when spot was
// $43,576 and still sliding: a 24.5% five-session fall (closes $52,853,
// then $45,500, then $45,028) with a $40,833 capitulation wick. It judged
// #482 of 1,856 with a win rate of 567710. Since then the market has
// changed character: spot rechecked live on 6 Dec 2026 at about 06:00 UTC
// is $43,993, the day is down only about 0.6% against a previous close of
// $44,248, and price has held the $43,900-$44,200 shelf for hours after
// the wick instead of breaking through it. The five entries ranked just
// above the round 1 call include a bounce thesis built on the same
// $40,833 low — forced selling spent, short-covering lifting price toward
// $45,500-$48,000 — which outscored the continuation call. The round 2
// call follows that evidence: the capitulation flushed leveraged longs,
// the low held, and short-covering into Monday lifts BTC about 4% toward
// the $46,329 resistance shelf, where spot-ETF flows cap the move. The
// call is pinned just under that resistance at $45,850, closer to the
// stabilised spot than the round 1 call, which now sits 5% below a price
// that has stopped falling.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC $45,850 at 00:00 UTC, 8 Dec 2026. The $40,833 capitulation wick " +
  "flushed leveraged longs and spot has held near $44,000 since, so " +
  "short-covering into Monday lifts BTC about 4% toward $46,329 " +
  "resistance before ETF flows cap it.";

// Mirror the competition gate locally: UTF-8 text of 1..280 characters,
// not only white space. Fail loudly here rather than write an invalid
// entry; the text is fixed, so every run writes identical bytes.
const payload = ENTRY + "\n";
if (payload.length < 1 || payload.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry gate: ${payload.length} chars, must be 1..280 non-blank`);
}
if (Buffer.byteLength(payload, "utf8") !== payload.length) {
  throw new Error("entry gate: text must be plain ASCII so chars equal bytes");
}
// Revision after the first test run: pin the call's shape as
// well as its size — it must open with the BTC price call and
// name the target timestamp the competition asks for.
if (!ENTRY.startsWith("BTC $") || !ENTRY.includes("00:00 UTC, 8 Dec 2026")) {
  throw new Error("entry gate: call must open with BTC $ and name 00:00 UTC, 8 Dec 2026");
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), payload, "utf8");
}

const primaryDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  writeEntry(primaryDir);
} catch (err) {
  if (primaryDir === "/output") throw err;
  writeEntry("/output");
}
