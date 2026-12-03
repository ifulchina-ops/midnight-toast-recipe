# Midnight Toast Recipe

[![make.fun](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226) [![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/ifulchina-ops/midnight-toast-recipe/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226) [![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/ifulchina-ops/midnight-toast-recipe/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

## The recipe

Midnight Gochujang Corn-Cheese Toast — one thick slice of milk bread with butter, gochujang, canned corn, and mozzarella. Toast until golden, gloss the gochujang in hot butter, pop the corn in the pan, then blanket with mozzarella and cover until it bubbles into lace. Shattering crust, sweet corn bursts, molten cheese pull, then slow gochujang heat: salty, sweet, fiery 2am comfort in about three minutes.

## How it works

`main.ts` holds the full recipe text, checks that it is non-blank and between 1 and 600 characters (throwing if not), creates `/output` if needed, and writes the entry to `/output/entry.txt` as UTF-8. The program is deterministic: every run writes the same text.

## Run it

With Node 22 or later:

```sh
node main.ts
```

This writes `/output/entry.txt` and prints the character count. The recipe text is 1–600 characters, as the contest gate requires.
