# Migration execution, GitHub, Docker and release gates

Use our existing issue, PR, labels and merge workflow. A migration epic references small capability issues and approved decisions; it is not a second task tracker. Keep original PHP source/lockfiles/artifact intact. Each migration slice has a distinct branch/workspace, explicit dependencies, source and target revision, test inventory and parity evidence. Avoid unrelated ancestor commits and force-pushing; check stacked PR base and actual candidate SHA. A merge is not cutover authorization.

## Delivery stages

| Stage | Required verification |
|---|---|
| Baseline PHP | Locked dependencies, safe existing tests, route/domain inventory and known failures |
| Rust foundation | Native scaffold, Docker, locked toolchains and dependencies, explicit test isolation |
| Capability parity | PHP/Rust contract and negative tests, data invariants, real browser/API where relevant |
| Coexistence | Ownership, old/new schema and identity compatibility, no duplicate background effects |
| Rehearsal | Packaged binaries/assets/storage, schema upgrades and rerun, cutover/rollback preserving new writes |
| Release | Separate authorization, exact artifacts, monitoring and reconciliation |

Use existing PHP CI rather than disabling it during the port. Provision clean-runner database images explicitly and use pinned digests; avoid relying on local caches. Run suites in isolated clusters, no inherited `.env` or production access. Keep a required aggregate for approved mandatory jobs; no false pass from missing or skipped tests. Scan both dependency graphs and actual release images, including dev/build dependencies. Track approved time-limited security exceptions. Make cache budgets explicit; no shared/global prune. Keep the PHP artifact usable throughout the rollback window.

## Expand and contract

Preserve prior migrations and use a single authorized schema runner. Add compatible schema changes first; transfer writers only when both schemas and business invariants have been verified. Backfill if needed with bounded batches and resumable evidence. Do not execute destructive down or fresh migrations on persistent data. Contract/remove old fields only after PHP retirement is approved. Rehearse on a prior-schema disposable copy and prove no fabricated migration ledger entries. Existing app recovery is not achieved simply by restoring yesterday's database.

## Cutover and recovery

Use the [migration cutover reference](../skills/laravel-rust-stack/references/migration-cutover.md) and [runbook template](../skills/laravel-rust-stack/templates/migration-cutover.md). Verify exact image and binary, assets, writable storage, migrations, startup and monitoring before changing traffic. Freeze or fence writers, drain/park queues, switch approved capability, verify committed data and effects, expand only on owner-approved thresholds. On failure, stop writes and reconcile. If PHP cannot consume Rust-written state, do not send traffic back blindly: use approved forward recovery or transformation. Backups, restore, RPO/RTO and preservation of writes after the switch require demonstrated evidence.

## Readiness and acceptance

Development-ready means safe local workflow, not migration completion. Merge-ready is revision-specific. Cutover-ready additionally requires approved parity, actual artifact proof, migration and recovery rehearsals, security acceptance and operational approvals. Retirement-ready adds completed rollback window and reconciliation. See [migration acceptance](../skills/laravel-rust-stack/references/migration-acceptance.md) for LM-01..LM-12. They are unexecuted requirements; use targeted tests on changes, and a small supervised real migration to validate the workflow. Do not make this design another indefinite adoption project.
