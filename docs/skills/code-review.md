# Skill: code-review

## Purpose

Provide an independent review of one task's diff against its source card, acceptance criteria, architecture, ADRs, policies, and tests.

## Preconditions

- Review in a separate agent session when available.
- Reviewer receives the task and changed diff/context, not the implementer's private reasoning.

## Review checklist

1. Does the diff satisfy each acceptance criterion?
2. Does it stay within the task's scope and preserve predecessor/dependency assumptions?
3. Are module interfaces, ownership, client/server boundaries, and API contracts respected?
4. Are validation, failure behavior, and health behavior tested?
5. Is OpenAPI updated with each route change and is drift checked?
6. Are security, secrets, and data boundaries handled according to relevant policies?
7. Are changes maintainable, testable, and free of unrelated files or hidden requirement changes?
8. Do recorded checks correspond to the current diff?

## Finding format

For each finding: severity; file and location; concrete scenario; violated criterion/policy; recommended correction. If no findings are observed, state what was inspected and the limits of the review.

## Guardrails

- Review evidence and code, not the implementer's claimed intent.
- Do not invent defects without a concrete path or scenario.
- Do not silently change code or criteria during review.
- The student decides to accept, reject with rationale, or request more verification for each material finding.
- Never fabricate review results; this file is workflow guidance only.
