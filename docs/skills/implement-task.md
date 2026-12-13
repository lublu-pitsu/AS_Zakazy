# Skill: implement-task

## Purpose

Implement one prepared and explicitly approved task through the CLI agent in the repository.

## Preconditions

- Task is READY; dependencies are satisfied.
- Source card, acceptance criteria, architecture, relevant ADRs, and policies have been read.
- Impact analysis exists.
- A plan is presented and the student has approved it.
- The task branch is created according to the project's Git workflow.

## Procedure

1. Re-state task ID, scope, and acceptance criteria.
2. Inspect current repository state and relevant files; report unexpected baseline changes.
3. Implement only the approved plan, preserving module ownership and API boundaries.
4. Keep related contract documentation synchronized, especially routes and OpenAPI.
5. Run checks requested by the task or plan; capture commands and actual outcomes.
6. If a failure appears, diagnose and fix only within task scope; never delete tests, weaken assertions, or change acceptance criteria to fit the result.
7. Summarize changed files, check outcomes, unresolved issues, and deviations for student review.

## Output format

Task ID; implementation summary; changed files; checks run with exact outcomes; deviations; open issues; proposed commit message.

## Guardrails

- Stop before edits if approval is absent or scope/ADR conflict appears.
- Do not claim tests/builds passed unless actually run.
- Do not add functionality not in the task.
- Respect the lab constraint that the student does not manually rewrite program code after agent implementation.
