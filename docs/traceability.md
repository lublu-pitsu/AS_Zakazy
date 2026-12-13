# Traceability: Lab 3 cards to OpenSpec plan

All rows below describe planned work. No implementation evidence, approvals, checks, review findings, commits, or merges are recorded.

| Lab 3 card | Requirement / architecture references | Planned OpenSpec artifacts | Planned branch / commit convention | Acceptance evidence to collect later |
|---|---|---|---|---|
| TASK-001 | НФТ01; ADR-001, ADR-003, ADR-010; PР01; modular monolith and interface list from Lab 2 architecture | `openspec/changes/establish-api-foundation/specs/api-foundation/spec.md`; `tasks.md`; `design.md` | `feature/TASK-001`; substantive commit message includes `TASK-001` | Clean checkout build; module directories/interfaces; client dependency-boundary check |
| TASK-003 | НФТ01; ADR-004; PР03; API component in Lab 2 architecture | Same OpenSpec change/spec; `tasks.md`; `design.md` | `feature/TASK-003`; substantive commit message includes `TASK-003` | Invalid request 400 with fields; undocumented route fails check; health route 200 |

## Dependency fragment

```text
TASK-001 (repository, packages, server module boundaries)
    └── TASK-003 (REST API skeleton, validation, OpenAPI, health)
```

TASK-001 provides the server workspace and API module boundary required for TASK-003. TASK-003 does not depend on TASK-002, and database connection/migrations remain out of this selected scenario.

## Evidence ledger template

For each task, add dated links or repository references only when the evidence exists: approved plan, agent log, changed files, actual check output, independent review, disposition of findings, commit, and merge. Do not convert a planned step into a completed claim.
