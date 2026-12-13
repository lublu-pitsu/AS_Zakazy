# Tasks: Establish the API foundation

Status legend: `[ ]` planned, `[x]` completed with evidence. Completion evidence is recorded in the per-task agent logs under .ai-log/.

## TASK-001 — Repository and module foundation

- [x] Read the source requirements, architecture, applicable ADRs, and project policies.
- [x] Prepare an impact analysis covering packages, interfaces, anticipated files, checks, ADRs, policies, and neighboring components.
- [x] Propose a plan; wait for explicit student approval before changes.
- [x] Agent establishes server, web, mobile, and shared TypeScript packages and one-command build configuration.
- [x] Agent creates the architecture-listed server module directories and declared interfaces; no application logic or database integration.
- [x] Agent runs the clean-checkout build and package-boundary checks; record actual commands and outcomes.
- [x] Run policy-check against the changed files and record findings.
- [x] Obtain independent code review; record each finding and the student's disposition.
- [x] Commit with a message identifying TASK-001; merge only after acceptance criteria pass.

Acceptance criteria from Lab 3:

1. Build command succeeds on a clean repository copy.
2. Every server module listed in architecture has a separate directory and declared interface.
3. Client packages have no dependency on the server package or database driver.

## TASK-003 — REST API skeleton and OpenAPI

- [ ] Start only after TASK-001 is accepted and merged (or otherwise available through the selected Git workflow).
- [ ] Read the source requirements, architecture, ADR-004, and policies PР01/PР03.
- [ ] Prepare an impact analysis and proposed plan; wait for explicit student approval.
- [ ] Agent implements common request handling, request-shape validation, unified error handling, health route, and route/OpenAPI consistency check.
- [ ] Agent runs build, targeted API behavior checks, route/OpenAPI consistency check, and available static checks; preserve failures and fixes.
- [ ] Run policy-check; verify route descriptions change together with routes.
- [ ] Obtain independent code review; document accepted/rejected findings and any follow-up.
- [ ] Commit with a message identifying TASK-003; merge only after acceptance criteria pass.

Acceptance criteria from Lab 3:

1. A malformed request receives HTTP 400 with a list of invalid fields.
2. A route absent from the OpenAPI description causes a validation/check failure.
3. Health route returns HTTP 200 when the server is running.

## Dependency and end-to-end scenario

`TASK-001 → TASK-003`. TASK-001 provides the server workspace and API module boundary on which TASK-003 builds. The observable scenario begins with a client calling the health route and receiving 200; a malformed API request yields 400 with invalid-field details, while route/OpenAPI drift is rejected by the check. The scenario is only a target for later agent implementation and verification, not a result already achieved.

