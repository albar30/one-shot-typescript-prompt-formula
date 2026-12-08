# One-Shot TypeScript Prompt Formula

[![One-Shot TypeScript Prompt Formula](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/albar30/one-shot-typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/albar30/one-shot-typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` writes a reusable prompt formula to `/output/entry.txt` — the text
a developer pastes to an AI coding agent to ship a clean, zero-bug
TypeScript app in a single pass.

The formula is a contract, not advice:

- **Role** — the agent acts as a senior TypeScript engineer.
- **Spec** — inputs, outputs, and failure modes are declared up front as
  `[DEFINE]` / `[LIST EACH]` placeholders; strict typing with no `any`, no
  `as`, no `@ts-ignore`; every boundary parses `unknown` through one typed
  `parseX(raw: unknown): Result<T, E>` function with a hand-written type
  guard; every failure mode maps to a typed error; one test per failure
  mode plus the happy path.
- **Verify** — five gates the agent must run and show evidence for
  (escape-hatch grep, typecheck, lint, test, build), with all commands as
  placeholders (`[SRC_DIR]`, `[TYPECHECK_CMD]`, `[LINT_CMD]`,
  `[TEST_CMD]`, `[BUILD_CMD]`) so the formula adapts to any repo.
- **Rules** — any red step restarts the whole gate; the final message must
  table every failure mode against its typed error and test name, and a
  blank row is red. Only then may the agent write SHIPPED.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18+ (runs TypeScript directly). The output is UTF-8 text
of 1–1000 characters.

## License

MIT — see [LICENSE](LICENSE).
