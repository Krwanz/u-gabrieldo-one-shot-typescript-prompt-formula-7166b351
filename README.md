# u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Krwanz/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Krwanz/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable one-shot prompt formula for building a clean, zero-bug TypeScript app with an AI coding agent — an entry for the [One-Shot TypeScript Prompt Formula bounty on make.fun](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

## What it does

`main.ts` writes the prompt formula to `/output/entry.txt`. The formula sets the agent's role, spells out non-negotiable engineering constraints (strict typing with no escape hatches, explicit error handling, tests, a clean build and lint gate), tells the agent how to verify its own work and what proof to show before calling the app shipped, and stays reusable across projects through placeholders (`[APP]`, `[STACK]`, `[FEATURES]`) and a `[MODE=minimal|standard|strict]` variant switch.

## Run it

```sh
node main.ts
```

Requires Node 22.18 or later (runs TypeScript directly). The formula is written to `/output/entry.txt` (982 characters, deterministic — every run produces byte-identical output).

## License

MIT — see [LICENSE](LICENSE).
