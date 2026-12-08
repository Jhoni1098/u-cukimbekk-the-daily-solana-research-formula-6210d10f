import { mkdirSync, writeFileSync } from "node:fs";

// The Daily Solana Research Formula — revised v2: added DefiLlama TVL and
// Santiment social volume as named sources, a funding-rate threshold, a
// volatility-triggered 4x/day cadence, and an escalation-only re-alert rule.
// SOL $59.89 (CoinGecko, ~14:20 UTC 8 Dec 2026).
const formula = [
  "SOL DESK — 07:00 UTC daily, 4x/day if SOL moves ±5%.",
  "1) Pull Pyth SOL/USD, CoinGecko price, Helius txns and active wallets, Birdeye DEX volume, DefiLlama TVL, Santiment social volume.",
  "2) Score 0-100: 24h return vs 30d z-score, whale transfers over $1M, DEX volume +50% WoW, funding over 0.05%.",
  "3) Alert when score >=70 with two signals agreeing; Telegram P1 when >=85 or -8% in 1h.",
  "4) Dedup: same signal once per 6h, re-alert only if score rises 10+.",
  "5) Quiet days: brief only. Fail loud: data stale over 15 min triggers DATA BLIND; retry x3, cache last good.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`Wrote ${formula.length} chars to /output/entry.txt`);
