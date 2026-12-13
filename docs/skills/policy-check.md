# Skill: policy-check

## Purpose

Independently compare a task's proposed or implemented changes with architecture constraints and project policies.

## Procedure

1. Read the task card, changed-file list, architecture, relevant ADRs, and source policy text.
2. Map each applicable policy ID to concrete files, dependencies, interfaces, routes, configuration, or tests.
3. Inspect client imports for direct database/service access (PР01); module imports and data ownership (PР02); route/OpenAPI parity (PР03); schema migration discipline (PР04); secret handling (PР09); new technical choices against ADRs (PР10); agent-authored requirement changes (PР12); and HTTPS/external payload boundaries where in scope (PР14).
4. Report each finding with policy ID, evidence path/line or command output, impact, and suggested in-scope correction.
5. Mark policies not applicable with a short reason; do not report an uninspected policy as passed.

## Guardrails

- This check is not a substitute for tests or independent code review.
- Do not invent policy details beyond the source policy.
- Do not edit requirements or ADR decisions to make a check pass.
- Record only checks actually performed and evidence actually observed.
