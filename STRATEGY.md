# Strategy

## Goal

Win the One-Shot TypeScript Prompt Formula bounty by writing the formula a
senior staff engineer would actually paste to their own AI coding agent
before a Monday sprint — not the longest text, the most usable one.

## Judge brief, in order

1. A reusable prompt formula that ships a clean, zero-bug TypeScript app in
   one shot. Anything that is not such a formula loses.
2. Concrete engineering constraints: strict typing with no escape hatches,
   explicit error handling, tests, a clean build and lint gate named as
   non-negotiable.
3. A verification loop: how the agent checks its own work and what proof it
   must show before calling the app shipped.
4. Reusability across projects: placeholders, parameters, short variants —
   never details tied to one app.
5. Clarity and economy: paste as written, follow without decoding jargon,
   every line earns its place.

## Approach

- **Contract shape, not checklist.** A contract with SPEC / VERIFY / RULES
  sections makes each requirement falsifiable: the gate is five commands
  with exit codes, not the agent's self-assessment.
- **Ban `as` entirely, not just `as any`.** The most common escape hatch in
  AI-written TypeScript is a hand-rolled `as` cast at a boundary. The
  formula forces one typed `parseX(raw: unknown): Result<T, E>` per
  boundary with a hand-written type guard, so "no `any`" is achievable
  rather than aspirational.
- **Commands are placeholders.** `[SRC_DIR]`, `[TYPECHECK_CMD]`,
  `[LINT_CMD]`, `[TEST_CMD]`, `[BUILD_CMD]` keep the formula reusable
  across repos and stacks instead of hardcoding `src`, `tsc`, `lint`.
- **Close the empty-list loophole.** A gate that only checks exit codes
  passes with zero failure modes declared. The final message must table
  every failure mode against its typed error and its test name, and a
  blank row is red — so the SPEC's `[LIST EACH]` cannot be left empty.
- **Economy.** 924 characters. No judge-addressed text, no preamble, no
  filler: every line is either a constraint, a gate, or a rule.

## Research

Three candidate formulas (checklist, contract, role+workflow) were drafted
with DeepSeek via TokenLab; the contract form was selected as strongest
because its verification is observable command output. A second DeepSeek
review of the draft found the three weak spots above (unparameterized
commands, no proof of correctness, under-constrained boundaries) and each
was fixed in the revision.
