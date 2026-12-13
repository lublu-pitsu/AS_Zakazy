# Change: Establish the API foundation

## Why

The Lab 3 plan identifies TASK-001 as the shared repository and module foundation, and TASK-003 as the REST API contract foundation. Completing both in dependency order enables an observable health check and consistent request validation without adding business operations.

## What changes

- Establish the TypeScript repository workspace for server, web, mobile, and shared code, with server module boundaries and declared interfaces derived from the approved architecture.
- Establish the shared REST API request-validation, error-response, health-check, and OpenAPI consistency requirements.
- Preserve the boundary that this change adds no application operations, database integration, authorization behavior, or deployment configuration.

## Source task mapping

| Source card | Planned scope | Dependency | Source |
|---|---|---|---|
| TASK-001 | Repository/package layout, build configuration, empty server modules and declared interfaces | None | Lab 3 report, lines 849–869 |
| TASK-003 | Shared API request handling, validation errors, health route, OpenAPI consistency check | TASK-001 | Lab 3 report, lines 894–916; dependency continues after line 916 |

These are planning artifacts only. No plan approval, implementation, build, test, review, or merge is recorded here.

## Impact

- Architecture: modular monolith, server modules with declared interfaces, clients communicate through API.
- API contract: request validation, uniform error envelope, health endpoint, OpenAPI document kept in sync.
- Validation: build/package boundary checks, invalid-request behavior, route/OpenAPI consistency, health response.
- Policies: PР01 and PР03 are directly applicable; PР02 and PР09 apply to module boundaries and repository configuration.

## Open questions

- Exact package manager, server framework, validator, and OpenAPI checker are not specified by TASK-001/TASK-003. Resolve against existing repository context and accepted ADRs before implementation; do not infer approval for a new technology.
- The Lab 3 card lists no health path or exact error JSON schema. Select these in the implementation plan from existing project context or record a question for the student.
