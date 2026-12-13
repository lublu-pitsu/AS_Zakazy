# Skill: test-and-fix

## Purpose

Run the relevant project checks after an approved implementation and correct genuine in-scope technical defects.

## Procedure

1. Read task acceptance criteria and identify the checks that prove each one.
2. Run the documented build first, then unit tests, integration/API checks, static analysis, and other relevant checks supported by the repository.
3. Record each command, environment assumptions, exit status, and concise output. Separate skipped/unavailable checks from passes.
4. For a failure, preserve its original output; identify whether it is implementation defect, environment issue, or unrelated baseline issue.
5. Fix only in-scope implementation defects, then rerun the failing check and any affected regression checks.
6. Verify all acceptance criteria have direct evidence or clearly mark them unmet.

## Guardrails

- Never remove a test to get a pass.
- Never weaken a check without a separately approved requirement change.
- Never alter acceptance criteria to match the implementation.
- Never claim success based on a command that was not run.
- Keep environment limitations explicit.
