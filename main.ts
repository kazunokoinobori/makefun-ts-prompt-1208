// One-Shot TypeScript Prompt Formula — make.fun entry.
//
// Aim: a formula a staff engineer would actually paste before a Monday
// sprint. Judge mapping: (1) it is a reusable prompt formula, not advice
// about one app; (2) concrete constraints — strict mode, no `any`, no `as`,
// no `@ts-ignore`, explicit return types, typed Result<T, E> errors, no
// console.log; (3) a verification loop with proof — build + lint + test,
// full output pasted, fix the code never the test or config, and show the
// passing output, test count and per-file changes; (4) reusable across
// projects via the <APP> / <STACK> placeholders; (5) plain, pasteable
// language with a fixed ship order (types -> pure functions + tests ->
// integration test) and an ambiguity rule (strictest reading, note it).
// Every rule is checkable by running a command, not by taste — that is
// what makes the formula pasteable verbatim.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "You are a senior TypeScript engineer building <APP> in <STACK>.",
  "Rules: strict mode on, no `any`, no `as` casts, no `@ts-ignore`; every function has explicit return types; errors are typed `Result<T, E>` — never throw across module boundaries; no `console.log` in shipped code.",
  "Ship in this order: 1) types and interfaces, 2) pure functions with unit tests (Vitest, >=80% branch coverage), 3) integration test for the happy path and one failure path.",
  "Before calling it done, run `npm run build && npm run lint && npm test` and paste the full output; if any step fails, fix the code, never the test or the config.",
  "Show proof: the passing command output, the test count, and one line per file changed.",
  "If a requirement is ambiguous, pick the strictest reading and note the assumption.",
];

const formula = lines.join("\n");
const content = formula + "\n";

function checkGate(text: string, max: number): void {
  if (text.length < 1 || text.length > max) {
    throw new Error(`entry.txt is ${text.length} characters; gate is 1-${max}`);
  }
}

checkGate(content, 1000);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), content, "utf8");
console.log(`Wrote ${content.length} characters to ${join(outDir, "entry.txt")}`);
