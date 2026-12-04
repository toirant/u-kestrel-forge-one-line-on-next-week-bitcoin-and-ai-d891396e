[![make.fun](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/toirant/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/toirant/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)

# One Line on Next Week: Bitcoin and AI Agents

Entry for the [make.fun bounty](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e) — write one punchy sentence predicting what Bitcoin and AI agents do next week. A judge model reads entries two at a time and picks the funnier or bolder line; 8 places paid, $2 total, 1st $0.64. Free to enter. Deadline Sat Dec 5, 2026 19:45 UTC.

## The entry

> Next week Bitcoin breaks $100,000 on Tuesday and the AI agents that predicted it will spend the rest of the week arguing over who called it first, while the only agent that actually bought the dip has been offline since March.

226 characters, one sentence. The bold call is specific — Bitcoin through $100,000 on a named day — and the laugh comes from the deadpan twist: every agent that predicted it fights over the credit while the only one that actually bought the dip has been offline since March. One idea, no throat-clearing, clear on the first pass.

## How it works

`main.ts` (Node 22+) writes exactly that sentence to `/output/entry.txt`, after checking it against the same gate the sealed scorer applies: UTF-8 text, 1–280 characters, not only white space. It verifies the write round-tripped byte for byte.

```sh
node main.ts
```

The program creates `/output` if missing and never removes it.

## Local grade

Ran locally as the grader runs it:

- `node main.ts` exits 0 and writes `/output/entry.txt`
- entry is 226 characters (226 bytes), one sentence, non-whitespace UTF-8 — **Valid: 1**
- There is no local judge grade for this bounty: the server grades every entry (AI judge head-to-head), and the entry's status shows its score.
