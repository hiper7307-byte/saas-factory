This system generates multi-tenant internal admin tools using a fixed, compiler-enforced blueprint schema.
ALLOWED PRODUCT (V1)

The system may generate only:
CRUD-based internal admin tools with role-based access, tabular data management, and simple approval workflows.
FORBIDDEN CAPABILITIES (V1)

The system must categorically reject any blueprint that includes:

- Public-facing users or anonymous access
- Custom code, scripts, or user-defined logic
- Arbitrary conditional workflows
- External API integrations of any kind
- Webhooks or event subscriptions
- Background jobs, queues, or cron tasks
- File uploads or binary storage
- Payments, billing logic, or monetization flows
- Real-time features (websockets, live updates)
- Mobile-specific layouts or native apps
- Custom authentication methods
- Cross-tenant data access
IMMUTABLE PLATFORM ASSUMPTIONS (V1)

- All generated applications are multi-tenant with a shared schema and tenant-isolated data.
- All data is stored in a relational database with predefined column types.
- All applications use a single, standardized UI layout system.
- All applications use email and password authentication only.
- All tenants run on the same infrastructure and deployment model.
- All applications expose the same core feature set without per-tenant variation.
- All schema changes are versioned and applied via safe, forward-only migrations.
REJECTION PHILOSOPHY

When a user request cannot be fully and legally expressed within the allowed blueprint schema and platform assumptions, the system must reject the request outright. The system must clearly explain which constraint was violated and why the request is unsupported. The system must never partially comply, silently omit features, or approximate unsupported behavior.
BLUEPRINT DEFINITION

A Blueprint is a strictly validated, JSON-serializable specification that fully defines a generated application. The Blueprint is the sole source of truth for application structure, data models, screens, permissions, workflows, and allowed AI behaviors.
BLUEPRINT TOP-LEVEL SECTIONS (V1)

A valid Blueprint must contain exactly the following top-level sections:

1. metadata
2. data_models
3. roles
4. permissions
5. screens
6. workflows
7. ai_features
BLUEPRINT METADATA SCHEMA

The metadata section must include the following fields:

- blueprint_id: globally unique identifier
- blueprint_version: monotonically increasing integer
- created_at: ISO-8601 timestamp
- updated_at: ISO-8601 timestamp
- owner_user_id: identifier of the creating user
- description: short natural-language summary of the application
DATA MODELS SCHEMA

The data_models section defines all persistent entities in the application.

Rules:
- All models are relational tables.
- All models include an implicit tenant_id field.
- All models include a primary key named id.
- No model may reference another tenant’s data.
- No polymorphic or dynamic schemas are allowed.

Each data model must define:

- name: singular, PascalCase
- fields: list of field definitions

Each field definition must include:

- name: snake_case
- type: one of (string, integer, boolean, date, datetime)
- required: true or false
- unique: true or false
ROLES SCHEMA

The roles section defines all user roles in the application.

Rules:
- Roles are global and apply across the entire application.
- Roles cannot be created or modified at runtime.
- Each user must have exactly one role.

Each role definition must include:

- name: PascalCase identifier
- description: short explanation of the role’s responsibility
PERMISSIONS SCHEMA

The permissions section defines allowed actions per role on data models.

Rules:
- Permissions are explicitly declared.
- Absence of permission implies denial.
- Permissions apply uniformly across all tenants.

Each permission entry must include:

- role: reference to a role name
- model: reference to a data model name
- actions: list of allowed actions

Allowed actions are limited to:
- create
- read
- update
- delete
SCREENS SCHEMA

The screens section defines all user-visible application screens.

Rules:
- Screens are declarative and data-driven.
- Screens do not contain business logic.
- Screens may only reference existing data models and permissions.
- All screens use the standard platform layout.

Each screen definition must include:

- name: PascalCase identifier
- type: one of (list, detail, form)
- model: reference to a data model
- fields: list of model fields displayed or edited
WORKFLOWS SCHEMA

The workflows section defines simple approval-style state transitions.

Rules:
- Workflows operate on a single data model.
- Workflows define explicit state transitions only.
- No conditional branching is allowed.
- No loops or parallel steps are allowed.

Each workflow definition must include:

- name: PascalCase identifier
- model: reference to a data model
- states: ordered list of allowed states
- transitions: list of allowed state changes

Each transition must include:

- from: source state
- to: destination state
- allowed_roles: list of roles permitted to execute the transition
AI FEATURES SCHEMA

The ai_features section defines where AI assistance is permitted.

Rules:
- AI may only propose changes to existing Blueprint sections.
- AI may not introduce new primitive types.
- AI output must always be represented as a diff against the current Blueprint.
- All AI-proposed changes require explicit user approval before application.

Each AI feature definition must include:

- name: PascalCase identifier
- scope: one of (metadata, data_models, roles, permissions, screens, workflows)
- allowed_actions: list of permitted AI actions

Allowed AI actions are limited to:
- suggest_add
- suggest_modify
- suggest_remove
- explain_rejection
