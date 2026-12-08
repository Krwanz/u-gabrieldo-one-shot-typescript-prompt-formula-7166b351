import { mkdirSync, writeFileSync } from "node:fs";

// One-Shot TypeScript Prompt Formula: paste this to an AI coding agent
// to ship a clean, zero-bug TypeScript app in a single pass.
const FORMULA = `You are a senior TypeScript engineer. Build [APP] in one pass. Stack: [STACK]. Deliver [FEATURES] as a complete, runnable app.

NON-NEGOTIABLE RULES:
1. Strict typing: tsconfig strict on. No any, no as casts, no @ts-ignore, no non-null assertions. Every exported function is explicitly typed.
2. Explicit errors: every failure path returns a typed Result or throws a named error. Never swallow errors.
3. Tests: unit tests for every branch and error path, plus one integration test per feature. All tests must pass.
4. No stubs: ship no TODO, placeholder, or commented-out code.
5. Gates before done: tsc --noEmit, eslint, and the full test suite must all pass with zero warnings.

VERIFY BEFORE SHIPPING: run the app end to end once, run all gates, paste their outputs as proof, fix every failure, re-run until green. If a gate cannot run, say so. Never claim "done" without evidence.

VARIANTS: [MODE=minimal|standard|strict]. Minimal skips lint; strict adds full branch coverage.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`Wrote /output/entry.txt (${FORMULA.length} characters)`);
