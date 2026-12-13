# Traceability: Lab 3 cards to OpenSpec plan

The plan is preserved below. The implementation and verification records follow the table.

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

## Implementation and verification records

| Original Lab 3 ID | Repository branch | Implementation commit | Evidence |
|---|---|---|---|
| TASK001 | feature/TASK-001 | 7472c24 | [Agent log](../.ai-log/TASK-001.md). Clean source build and boundary check. |
| TASK003 | feature/TASK-003 | ef5021d | [Agent log](../.ai-log/TASK-003.md). Live 200 and 400 responses, three contract tests, four HTTP tests. |
