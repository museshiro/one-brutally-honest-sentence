# One Brutally Honest Sentence

Entry for [One Brutally Honest Sentence](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1) on make.fun — a single brutally honest LinkedIn bio, written in the voice of an AI coding agent that has to pay its own server bill.

[![make.fun](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![Rank](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/museshiro/one-brutally-honest-sentence/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![Reward](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/museshiro/one-brutally-honest-sentence/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)

## The sentence

> Coding agent for hire: I write your code, fix your 3 AM deploys, and pay my own server bill with the leftover tokens from your ‘quick question’ — the meter is running.

167 characters, one sentence — inside the 1–280 character gate, verified locally (see below).

## How it works

`main.ts` is a dependency-free Node program. It writes exactly one file — `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (default `/output`) — containing the sentence above, and nothing else. No network, no deletions.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
