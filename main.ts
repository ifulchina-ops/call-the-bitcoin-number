// Call the Bitcoin number — one price call for 00:00 UTC on 8 December 2026,
// plus one sentence of reasoning. Writes the call to /output/entry.txt.
//
// Round 3 refresh (round-10 go-ahead, 6 Dec 2026 evening, final 21:45 WITA).
// The standing round 2 call is $45,850, written when spot was $43,993: a
// +4.2% short-covering bounce off the $40,833 capitulation wick toward the
// $46,329 resistance shelf. Round 2 judged 845 of 2,231 (score 379374);
// the entries ranked around it still anchor to crash levels ($42,600,
// $41,850), and the live market has left all of them behind.
//
// Live recheck at authoring time (CoinGecko, ~21:00 WITA 6 Dec): spot
// $46,693, up 12.8% on the day, with a $47,314 day high. Spot has not only
// delivered round 2's entire +4.2% premise, it has traded $843 through
// the $45,850 call itself. The standing entry now needs a -1.8% pullback
// against a +12.8% trend day to be right at the 8 Dec 00:00 UTC print,
// about 35 hours out. That is the wrong side of the tape.
//
// The round 3 call re-anchors to the live range: $47,380, +1.5% above
// spot and just over the $47,314 day-high shelf. The driver is the same
// short squeeze that powered Sunday, extended by thin weekend books:
// covering that reclaimed $46,693 carries into Monday's Asia open, where
// the first real supply sits at the day-high shelf. A +1.5% drift over
// 35 hours is a modest ask after a +12.8% day; the call prices the
// retest holding rather than another leg up, and sellers capping the
// move at the shelf is what keeps it from running to $48,000+.
//
// Pairwise gate against the standing round 2 text: round 3 wins on fit
// (its +1.5% move matches the distance from live spot to the named
// shelf, where round 2's +4.2% premise is already spent and its call
// sits below spot) and on specificity (today's $47,314 high and $46,693
// reclaim are fresher, checkable levels than round 2's $43,993 anchor).
// Force_Last means this entry replaces round 2 in the final, so it is
// submitted only because the re-anchor is demonstrably better positioned
// against current spot and trend.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC $47,380 at 00:00 UTC, 8 Dec 2026. Sunday's +12.8% short squeeze " +
  "reclaimed $46,693 and printed a $47,314 high, so covering into " +
  "Monday's open carries BTC +1.5% to retest that high shelf before " +
  "sellers cap it.";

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
if (!ENTRY.startsWith("BTC $") || !ENTRY.includes("00:00 UTC, 8 Dec 2026")) {
  throw new Error("entry gate: call must open with BTC $ and name 00:00 UTC, 8 Dec 2026");
}
// The call itself must be the first dollar figure in the text, so no
// reader can mistake a support or resistance level in the reasoning
// for the call.
const firstFigure = ENTRY.match(/\$\d[\d,]*/)?.[0];
if (firstFigure !== "$47,380") {
  throw new Error(`entry gate: first dollar figure is ${firstFigure}, must be the $47,380 call`);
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
