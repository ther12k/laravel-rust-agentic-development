# PHP Laravel → Laravel Rust: migration lifecycle

This is a **separately approved reimplementation with behavioral and data compatibility**, not a syntax conversion, framework upgrade command or reason to discard a working PHP app. Laravel Rust is a new beta as of the December 2, 2026 research snapshot. No official automatic converter or wire-format compatibility is assumed. Check exact source and target releases. Follow the installed adoption skill for approvals, canonical issues, evidence and handoff.

## M0 — Discover and preserve

Capture source HEAD/tree/index, untracked work inventory, PHP and Laravel versions, composer.json/lock, npm lockfile, PHP extensions, first-party and third-party packages, Docker/CI, configuration names (not values), deployment revisions and runtime topology. Inspect before running Artisan, Composer hooks, tests, bootstrap code, schedulers, migrations or package installers. Build a sanitized route/actor and domain-invariant inventory; separate documented behavior, actual observed behavior, known bugs and desired changes. No production queries, logs, exports, key inspection or credential use without separate scope.

Ask owner about business reason, users, performance bottleneck evidence, supported versions, tenancy, critical workflows, downtime/maintenance window, budget, RPO (acceptable data loss), RTO (recovery duration), integrations, re-login tolerance and beta acceptance. Do not invent quantitative targets. Compare staying on PHP (including normal optimization), partial Rust service extraction, capability-by-capability replacement, or full replacement. An explicit NO_GO or DEFER decision is useful. Record baseline failures before changing anything.

## M1 — Choose migration strategy

| Strategy | Use when | Principal risk |
|---|---|---|
| Keep PHP / improve it | No measured migration benefit or beta unacceptable | Opportunity cost |
| Parallel capability slices (default proposal) | Production app can be decomposed by complete business workflows | Routing, identity, shared data ownership |
| Side-by-side replacement, single cutover | Small bounded application with rehearsable downtime | Large parity proof, data recovery |
| Separate data service / database | Domain or operational boundary genuinely requires it | Replication, reconciliation, consistency and rollback complexity |

Default to preserving the existing database engine and business schema. The Rust docs currently describe PostgreSQL, MySQL/MariaDB and SQLite drivers; verify features and exact server-version support. Other engines or package-specific behavior need a separate feasibility decision. Do not silently convert MySQL to PostgreSQL. No rewrite of original migrations or copying PHP migration rows into Rust's ledger without a proved, approved baseline procedure.

Map capability dependencies, all routes (including auth and internal endpoints), readers, writers, schema authority, queue/scheduler ownership, session boundary and frontend transitions. Agree on compatibility rules and rollback feasibility before selecting route split. Do not assume arbitrary route-level coexistence is safe: a workflow may span multiple routes, background jobs and shared tables.

### Example coexistence (illustrative only)

```mermaid
flowchart TD
  U[Clients] --> R[Approved ingress route ownership]
  R --> P[PHP capabilities retained]
  R --> N[Rust capabilities migrated]
  P --> D[(Existing database engine)]
  N --> D
  P --> QP[PHP queue and scheduler]
  N --> QR[Rust queue and scheduler]
  O[Single approved schema authority] --> D
```

One writer per capability means all mutation paths (HTTP, jobs, imports, scheduled commands, callbacks, admin scripts) follow the same ownership rules. Separate runtime roles and queue namespaces where feasible. A read-only shadow must not create sessions, send mail, mutate caches, dispatch jobs or call live third parties. If isolation cannot be demonstrated, replay sanitized synthetic inputs offline. No uncontrolled dual writes or mirrored production write traffic.

## M2 — Foundation and slices

Create target Rust workspace separately. Keep PHP reproducible, including legacy dependency lockfiles, native scripts, current image and tests. Add Rust official skeleton only after design approval; keep its native AGENTS.md and framework skills. Reuse UI assets only after confirming licensing and actual compatibility. Use dual CI pipelines as appropriate; test old and new implementations with independent database copies seeded to equivalent logical state, not a simultaneously mutated shared test DB. Implement one approved vertical slice with PR issue, characterization tests, compatibility matrix and explicit scope. Start with high-uncertainty spikes for auth/hash/encrypted values, required packages, legacy schema or queue payloads before promising cutover. A small low-risk read-only slice is useful, but not sufficient to de-risk writes.

Make the PHP→Rust mapping explicit; don't force class-per-class or controller-per-controller design. See [compatibility contracts](migration-compatibility.md). Maintain exact source/target versions and evidence. Approved behavior changes require separate requirement IDs and acceptance; don't silently preserve vulnerabilities or silently fix business behavior in a parity port.

## M3/M4 — Rehearse, release, retire

Use [cutover and recovery](migration-cutover.md), [acceptance scenarios](migration-acceptance.md), and the included templates. Separate authorization for staging rehearsal, production cutover, and legacy retirement. A deployment rollback does not undo schema changes or external side effects. Keep the old system and backups available during the agreed rollback window. If data written by Rust cannot be read/updated safely by PHP, traffic rollback is not ready. Preserve those writes through a tested forward recovery or reconciliation plan, not an automatic restore of the pre-cutover snapshot.

Adoption can hand off after an agreed, verified engineering foundation even if migration itself remains incomplete; outstanding slices stay in the issue backlog. Report migration completion only after approved parity, ownership transfer and acceptance; retirement only after the approved rollback window and checks. Use durable checkpoints after each slice, especially after interruption. Do not run indefinite synthetic suites or declare unsupported readiness.
