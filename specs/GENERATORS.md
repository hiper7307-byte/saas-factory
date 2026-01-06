GENERATOR OVERVIEW

Generators convert validated IR into executable application artifacts.

Each generator has a single responsibility and may not overlap with others.

The platform includes exactly the following generators:

1. Database Generator
   - Produces relational schema
   - Produces migration plans

2. Backend Generator
   - Produces CRUD APIs
   - Produces workflow endpoints
   - Produces access control enforcement

3. UI Generator
   - Produces list, detail, and form screens
   - Binds UI components to backend APIs
   - Enforces permissions at the UI layer

No generator may:
- Read Blueprint input directly
- Perform validation
- Introduce new behavior not present in IR
DATABASE GENERATOR RULES

The Database Generator must transform TableIR objects into relational tables.

Rules:
- Each TableIR maps to exactly one table.
- Table names are snake_case and pluralized.
- Columns map directly from ColumnIR definitions.
- Primary key is always id.
- tenant_id is required on every table.
- Unique constraints are enforced at the database level.
- Foreign keys are not allowed in v1.

Migrations:
- All schema changes are forward-only.
- No destructive migrations are allowed.
- Versioning is derived from Blueprint version.
BACKEND GENERATOR RULES

The Backend Generator must produce a fixed set of APIs per application.

Rules:
- CRUD endpoints are generated for each TableIR.
- Endpoints are RESTful and synchronous.
- All endpoints enforce tenant isolation.
- All endpoints enforce role-based permissions.
- No custom endpoints are allowed.

Workflow APIs:
- One transition endpoint per workflow transition.
- Transitions validate current state before execution.
- Transitions enforce allowed_roles.

Error Handling:
- All errors are deterministic and human-readable.
- Unauthorized access returns explicit errors.
- Invalid state transitions are rejected.
UI GENERATOR RULES

The UI Generator must render screens directly from ScreenIR definitions.

Rules:
- Each ScreenIR produces exactly one UI screen.
- Screen types map to fixed templates:
  - list → table view
  - detail → read-only record view
  - form → create or edit form
- Visible and editable fields are derived directly from ScreenIR.
- UI enforces permissions by hiding or disabling actions.
- UI contains no business logic.

Navigation:
- Navigation is auto-generated from screen definitions.
- No custom routing is allowed.
