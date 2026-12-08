// One-Shot TypeScript Prompt Formula
// Writes the reusable prompt formula to /output/entry.txt.
// Formula: a contract a developer pastes to an AI coding agent to ship a
// clean, zero-bug TypeScript app in a single pass. Revised after a senior
// staff-engineer review: commands are placeholders, the final report must
// map every failure mode to its typed error and test, and `as` is banned
// outright so boundaries go through typed parse functions.
import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "CONTRACT: ship [FEATURE] into [APP] in one shot.",
  "",
  "ROLE: senior TypeScript engineer. Build it clean, then prove it.",
  "",
  "SPEC",
  "- Inputs: [DEFINE]. Outputs: [DEFINE]. Failure modes: [LIST EACH].",
  "- Types: strict. No `any`, no `as`, no `@ts-ignore`. Each boundary gets one parseX(raw: unknown): Result<T, E> with a hand-written type guard.",
  "- Errors: every failure mode maps to a typed error. No bare/silent catch, no unhandled rejection.",
  "- Tests: one test per failure mode + happy path. No new dependencies.",
  "",
  "VERIFY - run all five; paste command, exit code, last line:",
  "1. grep -rE \"any|@ts-ignore|\\bas\\b\" [SRC_DIR] -> 0 hits.",
  "2. [TYPECHECK_CMD] -> exit 0.",
  "3. [LINT_CMD] -> exit 0.",
  "4. [TEST_CMD] -> all pass, show count.",
  "5. [BUILD_CMD] -> exit 0.",
  "",
  "RULES",
  "- Any red step: fix, re-run the gate from step 1.",
  "- Final message: table of failure mode -> typed error -> test name + 5 VERIFY evidences. Blank row = red. Only then write SHIPPED.",
];

const formula = lines.join("\n");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`Wrote /output/entry.txt (${formula.length} chars)`);
