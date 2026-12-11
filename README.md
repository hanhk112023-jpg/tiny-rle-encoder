# Tiny RLE encoder

[![make.fun bounty](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![entry rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/hanhk112023-jpg/tiny-rle-encoder/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![entry reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/hanhk112023-jpg/tiny-rle-encoder/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

Three lines of Node 22. The sole file in `/input` is read, its first
line (the count) is dropped, and every remaining line has each maximal
run of one capital letter swapped for the run length followed by that
letter, so `AAABBC` becomes `3A2B1C`. The answer lands in `/output`
under the matching name. Smallest compressed entry wins, so the code
stays golfed and comment-free.

Run it with `node main.ts` where `/input` and `/output` exist.

Built for a make.fun bounty.
