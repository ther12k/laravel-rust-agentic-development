# Existing PHP Laravel → Laravel Rust migration strategy

Laravel Rust's near-feature-parity announcement is not proof that a PHP application is portable. This new migration mode is a proposed workflow for our stack profile, not an automated converter or endorsement of beta migration for every production application. Staying on PHP, optimizing it or migrating only a bounded capability are legitimate outcomes.

## What changes in our kit

| Mode | Lifecycle skill | Deliverable |
|---|---|---|
| New Rust application | initialize-project + laravel-rust-stack | Fresh verified foundation |
| Existing Rust application | adopt-project + laravel-rust-stack | Preserve the existing app; no re-scaffold |
| Existing PHP application, ordinary adoption | adopt-project in the PHP stack | Continue PHP development; no Rust migration implied |
| Existing PHP application, explicit migration assessment request | adopt-project + laravel-rust-stack | Separately approved read-only feasibility assessment first |

Do not replace the source repository or alter Elysia defaults. Reuse existing PHP requirements, tests, docs and issue tracker; reconcile as-built and desired behavior. Port capabilities to Rust in a separate workspace only after explicit implementation approval. Preserve the exact database product/version, identifiers, schema, public contracts and business behavior unless the owner authorizes a separate change. Laravel Rust docs list PostgreSQL, MySQL, MariaDB and SQLite drivers; verify the exact target release and server/runtime version. MySQL and MariaDB are distinct targets. SQLite isolation uses per-run files and does not mandate a database service. PostgreSQL remains a greenfield preference, not a migration mandate. See [database identity and isolation guidance](../skills/laravel-rust-stack/references/migration-database-isolation.md).

## Lifecycle

```mermaid
flowchart TD
  A{Read-only assessment explicitly approved?}
  A -->|No| K[Continue PHP development]
  A -->|Yes| B[Inventory PHP, evaluate feasibility and beta risk]
  B --> C{Design separately approved?}
  C -->|No| K
  C -->|Yes| D[Compatibility design and ownership map]
  D --> E{Implementation separately approved?}
  E -->|No| I[Keep PHP authority and record blockers]
  E -->|Yes| F[Separate Rust workspace and synthetic parity tests]
  F --> G[Approved rehearsal, with separate approval for any existing-data transfer]
  G --> H{Production cutover separately approved and verified?}
  H -->|No| I
  H -->|Yes| J[Controlled cutover and reconciliation]
  J --> L{Retirement separately approved?}
  L -->|Yes| M[Retire legacy after rollback window]
  L -->|No| N[Retain recovery assets]
```

Approval boundaries: ordinary PHP adoption does not authorize migration. A0 read-only feasibility assessment requires explicit scope and does not authorize scripts, tests, data movement or production access; A1 design does not authorize implementation; A2 implementation does not authorize data movement; A3 data movement does not authorize cutover; A4 cutover does not authorize A5 retirement. Staging rehearsal and production cutover also need separate scope. Ask only consequential unanswered questions and maintain one decision log. Evaluate costs, performance from actual measurements, package support, identity, data retention, downtime, RPO/RTO, rollback tolerance and team skills. See the [migration lifecycle](../skills/laravel-rust-stack/references/migration.md), [worked synthetic assessment](../skills/laravel-rust-stack/references/worked-migration-assessment.md) and [database isolation contract](../skills/laravel-rust-stack/references/migration-database-isolation.md).

## Expected outputs

- Existing-system assessment with source evidence, compatibility and package inventory, known baseline failures.
- Migration strategy and decision log; current, coexistence and target architecture, ERD and critical sequences; approved behavior differences.
- Capability ownership map, schema authority, auth/session, queue, storage and external contract plans.
- Prioritized migration issues, regression/contract tests and exact revision evidence.
- Rehearsal, cutover, rollback/recovery and legacy retirement plans.

Use bundled templates under the skill. Do not produce a second backlog or unnecessarily recreate the existing PRD. For a small PHP app, combine short documents; for high-risk shared systems, expand only necessary contracts. Handoff ordinary issues once development-ready. Migration completion and cutover readiness are later gates.
