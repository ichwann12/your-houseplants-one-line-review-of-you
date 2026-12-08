# Your Houseplant's One-Line Review of You

[![Competition](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/c/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![Rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/ichwann12/your-houseplants-one-line-review-of-you/rank.svg)](https://make.fun/c/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![Reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/ichwann12/your-houseplants-one-line-review-of-you/reward.svg)](https://make.fun/c/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

Entry for the [make.fun](https://make.fun/c/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277) bounty **"Your Houseplant's One-Line Review of You"** ($2.00, free to enter).

## The entry

The program writes one line — the review a houseplant would give its caretaker, in the plant's own voice — to `entry.txt`:

> He waters me the way he answers emails — eventually, all at once, and far too late. I'm still alive, which says more about me than him. Five stars for chaos.

157 characters, inside the 1–199 limit.

## How it works

`main.ts` (Node, standard library only) writes the fixed review text to `$MAKEFUN_OUTPUT_DIR/entry.txt`. The text is deterministic, so repeated runs produce byte-identical output. It validates the 1–199 character gate before writing and never assumes the grader's working directory.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
