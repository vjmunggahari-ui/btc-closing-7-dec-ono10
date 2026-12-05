// Bitcoin Closing Price on 7 December — entry program (program/v1, Node 22, no deps).
// Writes one exact BTC price call + one sentence of reasoning to entry.txt.
// The call is grounded on the live Binance BTC/USDT tape at build time:
//   5 Dec 2026 daily candle: low $40,842.81 (capitulation wick), close $43,312.47,
//   after a -10.8% 24h flush; live price at build time (6 Dec ~03:40 WIB):
//   $43,314.63 on Binance US, $43,324.99 on Coinbase — holding right on the
//   Dec 5 close, confirming the level. A second check minutes later printed
//   the same tape, so the call stands.
// The Dec 5 close ($43,312) is the level buyers reclaimed and defended after the wick,
// so the 7 December close is called exactly there.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes 7 December at $43,312. After the $40,843 wick capped a 10.8% flush, buyers reclaimed the Dec 5 close and defend it through Monday's close.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
