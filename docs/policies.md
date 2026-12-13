# Project policies baseline

## Status and provenance

Summarized from Lab 2 report section 8, `work/Ементян_ЛР2_Отчет.txt` lines 648–715. Apply the source policy IDs; do not treat this summary as permission to alter them. The policies below are relevant to the selected TASK-001 → TASK-003 scope; other policies remain applicable to future work.

| ID | Rule | Verification guidance | Relevance |
|---|---|---|---|
| PР01 | Client applications communicate only through the API; no direct database access or SMS service calls from clients. | Inspect client dependencies and search their code for connection strings. | TASK-001 boundary |
| PР02 | A module accesses another module's data only through its interface; only the owning module changes its tables. Reports may read other tables without modifying them. | Inspect imports and queries against architecture's ownership table. | TASK-001 boundaries |
| PР03 | Every API change updates the OpenAPI description in the same change. A route/description mismatch blocks merge. | Compare registered routes with OpenAPI; mismatch fails checks. | TASK-003 acceptance |
| PР04 | Database schema changes only through migrations; ER diagram and data model update with schema. | Compare migrated schema with model. | Guardrail: selected change excludes database integration/schema |
| PР05 | Server checks permissions for every operation; each new operation has an unauthorized-access test. | Run access denial tests for relevant identities. | TASK-003 excludes authorization and application operations |
| PР09 | Database and external-service credentials come from environment variables and are not stored in repository. | Search repository for secrets. | Configuration/repository hygiene |
| PР10 | A decision on language, storage, external service, interaction, or module boundaries requires an ADR before implementation; a human sets an ADR to Accepted. | Compare new dependencies/technologies with ADRs. | Technology choice guardrail |
| PР12 | An AI agent does not add requirements or change ADR decisions without human consent; missing details become open questions. | Trace changes to requirement IDs and open questions. | Agent behavior |
| PР14 | Data is transmitted only over HTTPS; only specified data goes to external services; personal-data database is in Russia. | Inspect connection settings, region, and external-service payloads. | Deployment constraint; current scope defines no deployment |

## Change-control notes

- Preserve task scope: TASK-001 excludes application logic, database, and deployment. TASK-003 excludes application operations and authorization.
- Keep API route and OpenAPI edits together.
- Do not add a technology or dependency without reconciling it with the original ADRs and documenting a human decision where required.
- Never place secrets in repository files. A missing runtime value should be handled according to the source TASK-002 card if that later task is selected; TASK-002 is not part of this change.
- These are policy references, not a completed policy-check. Record actual checks and findings in the per-task agent logs only after they occur.
