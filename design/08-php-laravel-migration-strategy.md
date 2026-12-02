# Existing PHP Laravel → Laravel Rust migration strategy

Laravel Rust's near-feature-parity announcement is not proof that a PHP application is portable. This new migration mode is a proposed workflow for our stack profile, not an automated converter or endorsement of beta migration for every production application. Staying on PHP, optimizing it or migrating only a bounded capability are legitimate outcomes.

## What changes in our kit

| Mode | Lifecycle skill | Deliverable |
|---|---|---|
| New Rust application | initialize-project + laravel-rust-stack | Fresh verified foundation |
| Existing Rust application | adopt-project + laravel-rust-stack | Incremental engineering adoption |
| Existing PHP application | adopt-project + laravel-rust-stack, explicit migration request | Compatibility assessment, migration plan, approved slices and recovery proof |

Do not replace the source repository or alter Elysia defaults. Reuse existing PHP requirements, tests, docs and issue tracker; reconcile as-built and desired behavior. Port capabilities to Rust in a separate approved workspace. Preserve database engine, identifiers, schema, public contracts and business behavior unless the owner authorizes a separate change. Laravel Rust documents PostgreSQL, MySQL/MariaDB and SQLite drivers; unsupported engines need a separate decision. PostgreSQL remains a greenfield preference, not a migration mandate.

## Lifecycle

```mermaid
flowchart TD
  A[Read-only PHP inventory and owner discovery] --> B[Feasibility, beta risk and baseline]
  B --> C{Explicit migration decision}
  C -->|Keep or defer| K[Continue PHP development]
  C -->|Approve design| D[Compatibility matrix and ownership map]
  D --> E[Separate Rust workspace and proof of highest risks]
  E --> F[Approved capability slices and differential tests]
  F --> G[Rehearse coexistence, data recovery and release]
  G --> H{Cutover approved and verified}
  H -->|No| I[Keep PHP authority and record blockers]
  H -->|Yes| J[Controlled cutover and reconciliation]
  J --> L{Retirement separately approved}
  L -->|Yes| M[Retire legacy after rollback window]
  L -->|No| N[Retain recovery assets]
```

Approval boundaries: read-only assessment does not authorize execution of legacy scripts; baseline does not authorize migration; migration implementation does not authorize staging/production access; merge does not authorize cutover; cutover does not authorize retirement. Ask only consequential unanswered questions and maintain one decision log. Evaluate costs, performance from actual measurements, package support, identity, data retention, downtime, RPO/RTO, rollback tolerance and team skills. See [migration lifecycle](../skills/laravel-rust-stack/references/migration.md).

## Expected outputs

- Existing-system assessment with source evidence, compatibility and package inventory, known baseline failures.
- Migration strategy and decision log; current, coexistence and target architecture, ERD and critical sequences; approved behavior differences.
- Capability ownership map, schema authority, auth/session, queue, storage and external contract plans.
- Prioritized migration issues, regression/contract tests and exact revision evidence.
- Rehearsal, cutover, rollback/recovery and legacy retirement plans.

Use bundled templates under the skill. Do not produce a second backlog or unnecessarily recreate the existing PRD. For a small PHP app, combine short documents; for high-risk shared systems, expand only necessary contracts. Handoff ordinary issues once development-ready. Migration completion and cutover readiness are later gates.
