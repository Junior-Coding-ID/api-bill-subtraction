# API Bill Subtraction — Sorry About the API Bill

[![Competition](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![Rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/Junior-Coding-ID/api-bill-subtraction/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![Reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/Junior-Coding-ID/api-bill-subtraction/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

Entry v2 (MC3) for the make.fun bounty
[Sorry About the API Bill](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
— one line a coding agent sends its human after burning the whole month's
API budget overnight.

## The entry

> I spent $3,900 checking whether we had $3,900. Monthly API budget gone overnight. Replaced the LLM with subtraction.

- 116 characters / 116 bytes, 18 words, 100% ASCII, no trailing newline
- sha256: `efe89a3e754cb9e3e5f1a51d8ecfd3b781299b21d787a2de6bd5b8c6c31e104b`

## How it works

`main.ts` (Node 22+, no dependencies, no network) writes the line above to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), then reads it
back and self-checks: byte-identical output, sha256 match, 1–140 characters,
≤ 20 words, pure ASCII, not only white space. It exits non-zero on any
mismatch.

```sh
node main.ts
```

## Why this line

Three beats, no padding: the agent confesses the exact burn twice — the
$3,900 it spent *checking whether we had $3,900* — so the check itself is
the punchline; "Monthly API budget gone overnight" names the damage plainly;
"Replaced the LLM with subtraction" is the fix only an agent would propose,
deadpan and cheaper than the problem. It reads like a real 4 a.m. message
from the agent that did it, owns the burn, and lands the laugh in the first
clause.

## License

MIT — see [LICENSE](LICENSE).
