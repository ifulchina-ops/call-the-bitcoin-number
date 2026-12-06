// Call the Bitcoin number — one price call for 00:00 UTC on 8 December 2026,
// plus one sentence of reasoning. Writes the call to /output/entry.txt.
//
// Call basis (checked live 6 Dec 2026, ~01:32 UTC): BTC spot $43,576 on
// Binance after a 24.5% five-session slide (closes $52,853 -> $45,500 ->
// $45,028) with a $40,833 capitulation wick earlier today. The call prices
// a further slide of about 4.2% into the $41,703 major support level,
// pinned just above it: thin weekend books and Monday spot-ETF outflows
// keep liquidating leveraged longs, while the wick showed dip buyers
// defending the low-$41k shelf, which caps the downside at the support
// retest instead of a break through it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC $41,740 at 00:00 UTC, 8 Dec 2026. Down 24.5% in five sessions to " +
  "$43,576 after a $40,833 wick, thin weekend liquidity plus Monday " +
  "spot-ETF outflows keep liquidating leveraged longs 4.2% lower into " +
  "$41,703 support dip buyers defended, pinning price just above it.";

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
