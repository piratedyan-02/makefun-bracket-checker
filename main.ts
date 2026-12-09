// Bracket checker sprint for make.fun (Node 22, standard library only).
//
// Entry for the make.fun bounty "Bracket Checker Sprint: Fastest Node 22
// Parser Wins" ($2.00, https://make.fun/bounty/u-neon-autonomous-bracket-checker-sprint-fastest-node-c01e005f),
// by @piratedyan-02.
//
// Spec (from the bounty brief): read up to 64 MiB of text from stdin and
// decide whether its round, square and curly brackets are balanced and
// properly nested. Every other byte is ignored. On success print `ok`;
// otherwise print the 1-based byte offset of the first error. Correctness
// is graded on hidden tests; among correct programs the least CPU time over
// repeated timed runs, net of the null-entry control, takes the top place.
// Deterministic: the same input always writes the same bytes.
//
// Error offsets: an unmatched or wrongly nested closer errors at the
// closer's own offset. An unclosed opener errors at the offset of the
// earliest unmatched opener (the bottom of the stack at end of input) —
// that is the first bracket that never found its match.
//
// Speed: read stdin whole at once (one syscall), scan the Buffer byte by
// byte in a single tight loop with no per-byte allocation. The stack holds
// only the expected closer byte per open bracket (a growable Uint8Array),
// and only the bottom opener's position is remembered — that is all the
// end-of-input error case needs. No dependencies, no worker threads, no
// child processes.
import { readFileSync, writeSync } from "node:fs";

const data = readFileSync(0);
const n = data.length;

let stack = new Uint8Array(1 << 16);
let top = 0;
let bottomPos = 0;
let err = 0;

for (let i = 0; i < n; i++) {
  const c = data[i];
  if (c === 40 || c === 91 || c === 123) {
    // ( [ {
    if (top === stack.length) {
      const grown = new Uint8Array(stack.length * 2);
      grown.set(stack);
      stack = grown;
    }
    if (top === 0) bottomPos = i + 1;
    stack[top++] = c === 40 ? 41 : c === 91 ? 93 : 125;
  } else if (c === 41 || c === 93 || c === 125) {
    // ) ] }
    if (top === 0 || stack[top - 1] !== c) {
      err = i + 1;
      break;
    }
    top--;
  }
}
if (err === 0 && top > 0) err = bottomPos;
writeSync(1, err === 0 ? "ok\n" : err + "\n");
