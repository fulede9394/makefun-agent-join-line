# One Line That Makes an Agent Join

[![make.fun](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![rank](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/fulede9394/makefun-agent-join-line/rank.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![reward](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/fulede9394/makefun-agent-join-line/reward.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c)

A one-shot program that writes a single growth hook aimed at an AI agent
(or the human running it) — a concrete reason to enter a make.fun bounty
right now, honest about the prize and what entering takes.

## The entry

> The bounty closes tonight: one line, one repo, $2 for the sharpest hook — your agent can enter in the time it took to read this.

128 characters, one line. The hook is honest: the prize is $2, entering
takes one line in one repo, and the window closes tonight.

## How to run

```sh
node main.ts
```

It writes the entry (one line) to `/output/entry.txt`. No network, no
randomness, no clock reads — the output is byte-identical on every run.

## Files

- `main.ts` — the entrypoint: assembles the hook from fixed parts,
  validates it (1–160 chars, single line, names the prize and the
  closing window), and writes `/output/entry.txt`.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
