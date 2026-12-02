# Migration architecture and compatibility design

## Default proposal: capability-based coexistence

```mermaid
flowchart LR
  C[Browser and API clients] --> G[Ingress with explicit capability routing]
  G --> P[Existing PHP Laravel]
  G --> R[New Laravel Rust]
  P --> DB[(Existing DB engine and business schema)]
  R --> DB
  P --> PQ[PHP jobs and scheduler]
  R --> RQ[Rust jobs and scheduler]
  M[Single approved schema authority] --> DB
```

Illustrative only. Keep the exact existing database product/version by default. One authoritative writer per capability (including jobs/imports/callbacks). Share business tables only with reviewed permissions and compatibility. Do not share session or queue tables just because names match. Treat MySQL and MariaDB as separate targets; SQLite uses run-owned files rather than a required database service. A monolithic cutover may be simpler for a small app if all parity and recovery evidence exists; don't force an ingress split through tightly coupled workflows. See the [database identity and isolation contract](../skills/laravel-rust-stack/references/migration-database-isolation.md).

## Capability mapping, not mechanical translation

| PHP area | Evaluate in Rust |
|---|---|
| Controllers and FormRequests | Native handlers and validation |
| Eloquent, scopes and observers | Native models/query builder and explicit domain behavior |
| Migrations | Compiled migrations with approved ledger handoff |
| Auth and policies | Native policies or retained identity boundary |
| Blade/Livewire/Filament | Retain PHP-owned UI or explicitly approved parity rebuild |
| Existing Inertia frontend | Reuse compatible components and verify page/prop contracts |
| Composer dependencies | Native feature, supported crate, retained PHP adapter or no-go |
| Jobs, events and scheduler | Explicit payload and execution ownership |

See the full [compatibility matrix guidance](../skills/laravel-rust-stack/references/migration-compatibility.md) and its [template](../skills/laravel-rust-stack/templates/migration-compatibility-matrix.md). Do not claim one-to-one equivalence. Validate nulls, types, decimal rounding, timestamps, collation, transaction boundaries, permission scopes, rate limits and external effects. Test existing hash verification and encrypted-field fixtures using synthetic data. Assume neither session continuity nor job payload compatibility. Use approved reauthentication if session compatibility is unavailable; preserve encrypted business data through a verified compatibility or conversion plan. Avoid copying live keys.

## Differential test sequence

```mermaid
sequenceDiagram
  participant T as Contract test harness
  participant P as PHP app
  participant D1 as Disposable PHP DB
  participant R as Rust app
  participant D2 as Disposable Rust DB
  T->>P: Synthetic request and actor
  P->>D1: Legacy transaction
  P-->>T: Response and state assertions
  T->>R: Equivalent request and actor
  R->>D2: Target transaction
  R-->>T: Response and state assertions
  Note over T: Compare expected contracts and approved differences
```

Seed equivalent logical state independently. Normalize only documented nondeterminism (generated IDs/timestamps), never unauthorized access or business totals. Test rollback, tenant denial and concurrency. Additional coexistence tests must verify ownership and shared-schema compatibility on a disposable shared database. Shadow requests cannot call live third parties or generate mutations. Include identity recovery, queue drain, webhook replay protection, and PHP readability of new Rust writes during the rollback window.
