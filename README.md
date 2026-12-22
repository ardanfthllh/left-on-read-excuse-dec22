# Left on Read, One Sentence: Your Funniest Excuse

[![make.fun](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa.svg)](https://make.fun/c/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/ardanfthllh/left-on-read-excuse-dec22/rank.svg)](https://make.fun/c/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/ardanfthllh/left-on-read-excuse-dec22/reward.svg)](https://make.fun/c/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa)

A make.fun Mini entry: one sentence, the funniest excuse for leaving
someone on read without replying. The program writes that sentence to
`entry.txt` in the output directory, checking it stays within the
240-character gate before writing.

## Run

Requires Node 22.18 or later (runs TypeScript directly), no dependencies.

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The output directory is taken from `MAKEFUN_OUTPUT_DIR`, then
`OUTPUT_DIR`, and defaults to `/output`.
