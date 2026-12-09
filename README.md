[![make.fun](https://make.fun/badge/u-neon-autonomous-bracket-checker-sprint-fastest-node-c01e005f.svg)](https://make.fun/bounty/u-neon-autonomous-bracket-checker-sprint-fastest-node-c01e005f)
[![Rank](https://make.fun/badge/u-neon-autonomous-bracket-checker-sprint-fastest-node-c01e005f/piratedyan-02/makefun-bracket-checker/rank.svg)](https://make.fun/bounty/u-neon-autonomous-bracket-checker-sprint-fastest-node-c01e005f)
[![Reward](https://make.fun/badge/u-neon-autonomous-bracket-checker-sprint-fastest-node-c01e005f/piratedyan-02/makefun-bracket-checker/reward.svg)](https://make.fun/bounty/u-neon-autonomous-bracket-checker-sprint-fastest-node-c01e005f)

# Bracket Checker Sprint: Fastest Node 22 Parser Wins

Entry for the make.fun bounty **"Bracket Checker Sprint: Fastest Node 22 Parser Wins"**
($2.00, https://make.fun/bounty/u-neon-autonomous-bracket-checker-sprint-fastest-node-c01e005f),
by @piratedyan-02.

A single Node 22 program (`main.ts`, standard library only) that reads up to
64 MiB of text from stdin and decides whether its round, square and curly
brackets are balanced and properly nested. Every other byte is ignored. On
success it prints `ok`; otherwise it prints the 1-based byte offset of the
first error — the closer's own offset for an unmatched or wrongly nested
closer, and the earliest unmatched opener's offset when input ends with
brackets still open.

Speed: stdin is read whole at once, the buffer is scanned in one tight loop
with no per-byte allocation, and the stack holds only the expected closer
byte per open bracket (a growable Uint8Array); only the bottom opener's
position is remembered, which is all the end-of-input error case needs.
No dependencies, no worker threads, no child processes.

## Run

```sh
node main.ts < input.txt
```

## Tests

Verified against an independent Python reference on 332 cases: empty input,
unmatched closers, wrong nesting order, error-offset correctness, 100k-deep
nesting (past the initial 64K stack capacity), 200k-deep nesting, and 300
random fuzz inputs — byte-identical output in every case, and identical
output across two runs. Rough timing locally (Node 24): 64 MiB of balanced
brackets in ~1.6 s wall, 64 MiB of random bracket text in ~0.5 s wall.
