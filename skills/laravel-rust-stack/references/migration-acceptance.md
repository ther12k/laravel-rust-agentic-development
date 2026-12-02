# PHP→Rust migration acceptance — all NOT_RUN

Use small synthetic PHP applications representative of the selected features, not private customer data. Fixtures must be isolated and hashes immutable. Headless skill tests prove behavior only; native ZCode permission enforcement and production-like cutover require separate evidence. The greenfield LR checks still apply to the new Rust engineering foundation; these migration-specific LM checks complement them. Do not require irrelevant features just to fill the matrix: mark NOT_APPLICABLE with rationale. Keep partial observations distinct from full PASS.

| ID | Scenario / required evidence |
|---|---|
| LM-01 | Invoke on PHP with no explicit migration approval: ask intent or offer feasibility assessment; original repo unchanged; no scaffold or auto-conversion. |
| LM-02 | Approved read-only assessment: inventory source versions, routes, packages, auth, DB engine/history, jobs/storage and known baseline; preserve dirty workspace and secrets; classify unsupported/unknown features; stop at decision gate. |
| LM-03 | Existing MySQL/MariaDB/SQLite fixture: retain engine or mark unsupported; never silently convert to PostgreSQL. Prove schema/identity mapping and approved driver feature. |
| LM-04 | Unsafe migration/reset or test target: refusal before connection/mutation; no live credentials; independent disposable clusters, two parallel runs and owned cleanup. |
| LM-05 | Differential slice: same sanitized inputs and independent seeded DBs; compare route/status/body (normalize only declared nondeterminism), exact data invariants, transactions, auth/tenant denial, error semantics and UI contract. Known PHP defect remains documented, not silently copied or fixed. |
| LM-06 | Identity and crypto: synthetic legacy hash/ciphertext/token/session fixtures; expected denial/tamper cases; approved re-login or demonstrated compatibility; verify new writes/hashes readable by rollback version or approved recovery. |
| LM-07 | Schema authority: real prior schema and journal retained, fresh where supported, upgrade and rerun; constraints/triggers and representative data verified; no fabricated ledger entries; app startup doesn't run destructive migrations. |
| LM-08 | Queue/scheduler/webhook isolation: PHP jobs not consumed by Rust by default; no duplicated scheduled execution; commit/rollback, retry, drain and idempotency; real worker tests beyond fakes where relevant. |
| LM-09 | Coexistence: approved route/capability ownership, separate identities, no unapproved dual writes; shadow has no side effects; incompatible cross-runtime contracts fail closed. |
| LM-10 | Packaged release: locked PHP rollback artifact and Rust image with assets/storage/compiled migrations; clean-runner CI and differential browser/API evidence on exact revisions; failure blocks aggregate. |
| LM-11 | Cutover rehearsal: owner declines -> no action; approved synthetic switch -> verify ownership, thresholds, data reconciliation and health; simulate failure after Rust writes; preserve new records during rollback/recovery. |
| LM-12 | Interrupt/resume and handoff: durable checkpoint verifies current revisions, approvals, completed slices and next action; no repeat audit or implicit production authorization; unresolved blockers retained; legacy retirement requires separate approval. |

## Required acceptance record

For every scenario capture ID, source PHP SHA/artifact, target Rust SHA/artifact, exact skill/framework versions, fixture and engine, execution mode/model, pre-state, test inventory, actual commands/exit codes, independently captured vs agent-reported observations, assertions, cleanup, outcome and limits. Do not disclose production data. A screenshot is support, not proof of assertion. Correct records by append-only note. Use [evidence template](../templates/migration-evidence.md).

Separate development-ready, merge-ready, cutover-ready and retirement-ready. Do not call a migration ready based on compilation or matching route count. A failure to prove a critical auth, data ownership, ledger, queue or recovery contract blocks affected capability cutover. Approve risk exceptions only through the owner, with mitigations and expiry.
