# API foundation specification

## ADDED Requirements

### Requirement: Shared repository foundation

The repository SHALL provide TypeScript packages for the server, web client, mobile client, and shared code, buildable with one command. The server SHALL expose the module boundaries and declared interfaces listed in the project architecture. Client packages SHALL NOT depend on the server implementation package or a database driver.

#### Scenario: Clean repository build

- WHEN the documented build command is run on a clean repository copy
- THEN all packages build without errors

#### Scenario: Server module boundaries

- WHEN the repository structure is checked against the architecture module list
- THEN each server module has a separate directory and a declared interface

#### Scenario: Client dependency boundary

- WHEN client package dependencies are inspected
- THEN neither client depends on the server implementation package nor a database driver

### Requirement: Consistent API request and error handling

The API SHALL validate request shapes and return HTTP 400 with the invalid fields for malformed requests. The API SHALL use one consistent error response format. The exact error envelope must follow accepted project context or be explicitly decided before implementation.

#### Scenario: Invalid request

- WHEN a request fails its declared shape validation
- THEN the API responds with HTTP 400 and identifies the invalid fields

### Requirement: OpenAPI stays synchronized

The OpenAPI description SHALL be updated with API routes. The repository SHALL provide a check that fails when a registered route is missing from the OpenAPI description.

#### Scenario: Undocumented route

- WHEN a registered route has no corresponding OpenAPI entry
- THEN the route/description consistency check fails

### Requirement: Service health endpoint

The running API SHALL expose a service health route that responds with HTTP 200. Its exact path is unresolved by the source card and must be fixed from repository conventions or student decision before implementation.

#### Scenario: Healthy service

- WHEN the health route is called on a running server
- THEN it responds with HTTP 200
