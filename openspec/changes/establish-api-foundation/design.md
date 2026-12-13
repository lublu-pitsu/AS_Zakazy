# Design: API foundation

## Context and constraints

The system is a modular monolith. Three client components use one HTTPS API. The server owns application rules and is split into modules with declared interfaces. Node.js and TypeScript are specified; clients use React and React Native. This change covers only TASK-001 and TASK-003.

## Intended structure

Create packages for the server, web client, mobile client, and shared types. Within the server package, create one module directory per server module in `docs/architecture.md`, each exposing its declared interface. The API component is the request boundary and may call application modules through their interfaces. Client packages must not import server implementation packages or database drivers.

The exact package manager, directory names, framework, validation library, and checker remain implementation choices constrained by existing repository evidence and ADRs. Resolve them in the task plan before modifying files.

## API behavior

- Validate request shape at the API boundary.
- A malformed request returns HTTP 400 and identifies the invalid fields.
- Errors use one documented response shape; its exact property names must be taken from existing accepted project context or proposed for student decision before implementation.
- Provide a service health route that returns HTTP 200 while the server is operational. Its exact path is to be resolved from repository conventions or recorded for approval.
- Keep the OpenAPI document synchronized with routes. A route missing from the document must fail the consistency check.
- HTTPS is required in deployment. Local development transport is not defined by the source task.

## Boundaries

Out of scope: database connection/migrations (TASK-002), application operations, authorization, deployment, and changes to prior lab outputs. Do not edit program code manually; any eventual implementation in the lab must be performed by the CLI agent after a student-approved plan.

## Validation plan (not execution evidence)

1. Build all packages from a clean checkout.
2. Verify each architecture-listed server module has a directory and declared interface.
3. Inspect dependency graph to ensure clients do not depend on server package or database driver.
4. Send malformed input and verify 400 plus invalid-field details.
5. Deliberately compare registered routes with OpenAPI and ensure an undocumented route fails the check.
6. Call the health route and verify 200.

No checks have been run as part of this design document.

## Source and status

Derived from Lab 3 TASK-001 and TASK-003 acceptance criteria (report lines 849–916), architecture and project rules in Lab 2, and ADR-004. These are proposed requirements for the OpenSpec change; they have not been implemented or verified.
