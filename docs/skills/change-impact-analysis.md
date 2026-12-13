# Skill: change-impact-analysis

## Purpose

Before a task changes files, identify affected system boundaries and checks using the task card, accepted requirements, architecture, ADRs, and project policies.

## Inputs

- One source task ID and its full card.
- Acceptance criteria, dependencies, and explicit in/out-of-scope boundaries.
- Relevant architecture, ADRs, policies, existing repository state, and tests.

## Procedure

1. Confirm the task is READY and its predecessors are accepted or available.
2. Read the source card and cite its requirement IDs and acceptance criteria.
3. Identify affected components, module interfaces, API contracts, package boundaries, and neighboring features.
4. List likely files as hypotheses; inspect the repository before treating them as actual changes.
5. Identify tests and checks needed for every acceptance criterion.
6. Identify applicable ADRs and policies. Flag any technology or requirement gap as an open question; do not decide for the student.
7. Check for scope expansion and dependency conflicts.
8. Produce a concise impact report and proposed risk-based verification list.

## Output format

`Task / source`; `components`; `interfaces`; `candidate files`; `tests/checks`; `ADRs/policies`; `neighboring impact`; `assumptions/open questions`; `out-of-scope risks`.

## Guardrails

- Do not edit files in this skill.
- Do not invent requirements or treat an unaccepted ADR as accepted.
- Mark candidate files as tentative until inspected.
- Preserve source task identifiers in the report.
