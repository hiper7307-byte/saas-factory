/**
 * IR INVARIANTS
 *
 * These rules must always hold for a valid Intermediate Representation.
 * They are not enforced here, but must be enforced by the compiler.
 *
 * - All table names are unique.
 * - All column names are unique within a table.
 * - All tables include an implicit tenant_id column.
 * - All permissions reference existing roles and tables.
 * - All screens reference existing tables and columns.
 * - Editable columns must also be visible columns.
 * - Workflow states are non-empty and ordered.
 * - Workflow transitions reference valid states and roles.
 * - The IR contains no user-facing abstractions.
 * - The IR is fully deterministic and reproducible.
 */
export {};
//# sourceMappingURL=irTypes.js.map