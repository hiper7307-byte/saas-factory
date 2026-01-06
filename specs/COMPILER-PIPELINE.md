COMPILER PIPELINE OVERVIEW

The platform compiles a Blueprint into a running SaaS through a fixed, deterministic pipeline.

The pipeline stages are:

1. Blueprint Ingestion
   - Accept raw Blueprint JSON
   - Verify JSON structure and required sections

2. Schema Validation
   - Validate Blueprint against the language specification
   - Reject illegal primitives or forbidden states

3. Normalization
   - Expand implicit fields (tenant_id, id)
   - Canonicalize ordering and defaults

4. Intermediate Representation (IR) Generation
   - Convert Blueprint into a normalized, internal form
   - Remove all user-facing abstractions

5. IR Validation
   - Enforce cross-section invariants
   - Detect impossible or contradictory configurations

6. Code Generation
   - Generate database schema
   - Generate backend services
   - Generate UI components
   - Generate access control rules

7. Deployment
   - Apply migrations
   - Deploy application artifacts
   - Register tenant metadata

8. Runtime Enforcement
   - Enforce permissions
   - Enforce tenant isolation
   - Enforce workflow constraints
INTERMEDIATE REPRESENTATION (IR)

The Intermediate Representation is a normalized, internal model derived from a Blueprint.

IR properties:

- All names are resolved and fully qualified.
- All implicit fields are explicit.
- All permissions are expanded into concrete access rules.
- All workflows are reduced to explicit state machines.
- All AI-related abstractions are removed.

The IR contains only executable structures and contains no user-facing language.
IR STRUCTURE

The IR consists of the following canonical objects:

1. ApplicationIR
   - id
   - version
   - tenant_model

2. TableIR
   - name
   - columns
   - primary_key
   - tenant_key

3. ColumnIR
   - name
   - type
   - constraints

4. RoleIR
   - name

5. PermissionIR
   - role
   - table
   - actions

6. ScreenIR
   - name
   - type
   - table
   - visible_columns
   - editable_columns

7. WorkflowIR
   - name
   - table
   - states
   - transitions

8. TransitionIR
   - from_state
   - to_state
   - allowed_roles
VALIDATION ORDER

The compiler must validate and fail in the following strict order:

1. Blueprint Structural Validation
   - Required sections present
   - No unknown top-level sections

2. Primitive Validation
   - All primitives conform to allowed schemas
   - No forbidden field types or values

3. Reference Validation
   - All cross-references resolve (models, roles, screens)
   - No dangling or circular references

4. Permission Completeness Validation
   - Every screen action is backed by an explicit permission
   - No implicit access is allowed

5. Workflow Consistency Validation
   - States are non-empty and ordered
   - Transitions reference valid states and roles

6. IR Integrity Validation
   - IR objects are complete and internally consistent
   - No missing executable fields

If any validation step fails, compilation must halt immediately and produce a deterministic error.
COMPILE-TIME VS RUNTIME ENFORCEMENT

The system enforces constraints at two distinct phases:

Compile-Time Enforcement:
- Blueprint schema validity
- Primitive legality
- Reference correctness
- Permission completeness
- Workflow consistency
- IR integrity

Any violation at compile time must prevent deployment.

Runtime Enforcement:
- Role-based access control
- Tenant data isolation
- Workflow state transitions
- API request authorization

Runtime enforcement may never compensate for compile-time failures.
DETERMINISM GUARANTEES

The compiler must satisfy the following determinism guarantees:

- Given the same Blueprint version, the generated IR must be identical.
- Given the same IR version, the generated application artifacts must be identical.
- Compilation must be idempotent and side-effect free.
- Ordering of fields, tables, screens, and roles must be canonicalized.
- No randomness or non-deterministic behavior is permitted in compilation.
- All generated outputs must be reproducible from source artifacts alone.
