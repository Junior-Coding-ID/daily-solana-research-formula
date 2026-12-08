# The Daily Solana Research Formula

[![make.fun](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Junior-Coding-ID/daily-solana-research-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Junior-Coding-ID/daily-solana-research-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A daily 06:10Z research formula for Solana: pull Coinbase SOL/BTC 1h candles,
DefiLlama Solana DEX volume and Solana Status, score the SOL–BTC spread with a
robust 30-day median/MAD z-score, and emit a tiered JSON brief (REVIEW / URGENT)
to Discord.

- **Entry:** [`entry.txt`](entry.txt) — v5-A1, 590 characters, 5 lines.
- **Entrypoint:** [`main.ts`](main.ts) — reads `entry.txt` next to itself and
  writes it verbatim to `/output/entry.txt` (or `./output/entry.txt` as a
  fallback), validating the 590-char / 590-byte length and a byte-identical
  SHA-256 round-trip before finishing.

Run it with Node:

```sh
node --experimental-strip-types main.ts
# or, with a TypeScript runner installed:
npx tsx main.ts
```
