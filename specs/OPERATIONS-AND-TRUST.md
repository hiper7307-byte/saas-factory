OPERATIONS AND TRUST OVERVIEW

This document defines how generated applications are operated safely over time.

The platform treats every generated application as a versioned, rebuildable artifact.

All operational actions must preserve:
- Determinism
- Data integrity
- User trust
BLUEPRINT VERSIONING

Each application is associated with a single active Blueprint version.

Rules:
- Blueprint versions are immutable once created.
- Every modification produces a new Blueprint version.
- Versions are identified by a monotonically increasing integer.
- Version history is preserved indefinitely.

Only one Blueprint version may be active per application at any time.
SAFE UPDATES AND REBUILDS

Updating an application follows this process:

1. User or AI proposes a Blueprint change as a diff.
2. The diff is validated against the language specification.
3. A new Blueprint version is created.
4. The new version is compiled into IR.
5. Migrations are generated and reviewed.
6. The application is rebuilt from scratch using the new IR.
7. The new version is deployed atomically.

Rules:
- Partial updates are not allowed.
- Failed builds do not affect the active version.
- Data migrations must be forward-only and non-destructive.
ROLLBACK STRATEGY

Rollback restores a previous Blueprint version as the active application.

Rules:
- Rollback selects a prior Blueprint version.
- The selected version is recompiled into IR.
- The application is rebuilt from that IR.
- No reverse data migrations are performed.

Data Compatibility:
- Rollback is permitted only if existing data conforms to the older schema.
- If data incompatibility is detected, rollback is rejected with explanation.
TENANT LIFECYCLE

Tenant management is handled independently of Blueprint versions.

Tenant Creation:
- A tenant is created with a reference to the current active Blueprint version.
- Tenant data is isolated by tenant_id from creation.

Tenant Suspension:
- Suspended tenants cannot access the application.
- Tenant data is preserved without modification.

Tenant Deletion:
- Tenant deletion permanently removes all tenant data.
- Deletion is irreversible once executed.

Rules:
- Blueprint changes never implicitly create or delete tenants.
- Tenant lifecycle actions are explicit and auditable.
DATA EXPORT AND DELETION

The platform must provide explicit data ownership guarantees.

Data Export:
- Each tenant may export all of its data at any time.
- Export includes all tables and records associated with the tenant_id.
- Export format is structured and machine-readable.

Data Deletion:
- Tenants may request permanent deletion of their data.
- Deletion removes all tenant records from all tables.
- Deletion is irreversible once completed.

Rules:
- Export and deletion actions are visible and auditable.
- No hidden data retention is permitted.
AI CHANGE PREVIEW AND APPROVAL

All AI-assisted changes follow a mandatory preview and approval flow.

Process:
1. AI proposes a change as a Blueprint diff.
2. The diff is validated against the language specification.
3. The system presents a human-readable preview of the changes.
4. The system explains the impact of the changes.
5. The user explicitly approves or rejects the change.

Rules:
- AI may not apply changes automatically.
- Rejected changes leave the system unchanged.
- All AI proposals and decisions are logged.
