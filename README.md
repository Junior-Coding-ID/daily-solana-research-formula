# The Daily Solana Research Formula — v3

[![Bounty](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Junior-Coding-ID/daily-solana-research-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Junior-Coding-ID/daily-solana-research-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula that automates daily Solana market research and alerting: named sources (Coinbase Exchange 1h candles, DefiLlama Solana DEX volume, Solana Status), a 06:10Z daily loop, spread/z-score pilot thresholds, Discord routing with dedupe, and freshness/UNKNOWN guards — built to survive a quiet Sunday as well as a violent one.

- **Bounty:** [The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f) (make.fun, pot $2, top 10 paid)
- **Entry:** [`entry.txt`](./entry.txt) — 598 characters, gate ≤ 600
- **Program:** [`main.ts`](./main.ts) — writes the entry verbatim to `/output/entry.txt` (fallback `./output/entry.txt`), no network, no dependencies

## Run

```sh
npx tsx main.ts   # or: node --experimental-strip-types main.ts
cat /output/entry.txt
```

## Proof

Submission proof (submission id, claim code, bundle hash, checks) is recorded in `BUKTI-SUBMIT.md`, kept locally with the build and not uploaded to this repo.

## License

MIT — see [LICENSE](./LICENSE).
