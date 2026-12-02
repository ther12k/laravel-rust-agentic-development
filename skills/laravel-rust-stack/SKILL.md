---
name: laravel-rust-stack
description: Explicit Laravel Rust stack profile for fresh projects, existing Rust projects, or separately authorized migration from PHP Laravel. Verify version compatibility, native skills, Docker, database isolation, behavioral parity, cutover and recovery. Never infer migration consent from adoption.
---
# Laravel Rust technology profile — experimental (design revision 2)

This profile supplements the installed Agentic Development Kit lifecycle skills. It does not grant permissions or replace Laravel's native framework guidance. Do not duplicate discovery, task trackers or generic governance. If a required companion skill/reference cannot be loaded, report the blocker and ask before substituting a workflow.

## 1. Select the operating mode explicitly

| Mode | Companion | Initial action |
|---|---|---|
| Fresh Laravel Rust app | `initialize-project` | Discovery, no scaffold before approval |
| Existing Laravel Rust app | `adopt-project` | Preserve behavior, audit and improve incrementally |
| Existing PHP Laravel → Laravel Rust | `adopt-project` | Read-only migration feasibility and compatibility assessment |

An existing PHP repository is not an empty Rust workspace. Adoption, framework selection, or loading this skill does not authorize a port. If intent is unclear, ask. Do not migrate any existing project implicitly, regardless of its stack. PHP→Rust requires explicit beta-risk acceptance and migration scope approval; a decision to remain on PHP is a valid outcome.

## 2. Load only relevant references

Read [framework](references/framework.md), [delivery](references/delivery.md), and [acceptance](references/acceptance.md) for Rust work. For PHP→Rust, also read [migration lifecycle](references/migration.md), [compatibility contracts](references/migration-compatibility.md), [cutover and recovery](references/migration-cutover.md) and [migration acceptance](references/migration-acceptance.md). Resolve paths from this skill's own directory. Use the installed companion's task and approval rules. Do not inspect private caches or session databases to find references.

## 3. Shared preflight and engineering contract

- Verify workspace identity, Git status, source/target revisions, disk/memory, concurrent workloads, allowed network and credentials. Preserve dirty worktrees. Use persistent isolated task workspaces and run-owned disposable resources. A worktree, container or loopback URL is not proof of isolation.
- Verify exact current upstream CLI/skeleton, framework maturity, database support, toolchains, lockfiles, image digests and native skill discovery. Use version-matched docs. Inspect executable installers, build scripts, macros, and package hooks before approved execution. No implicit host/global changes.
- Use [engineering contract](templates/engineering-contract.md). Ask only unresolved consequential questions. Record decisions as confirmed, proposed, open, deferred or delegated. Silence is not consent. Separate planned from executed evidence.
- For greenfield, PostgreSQL and native Inertia frontend are preferences, not automatic requirements. Preserve native AGENTS.md and .agents/skills. Build only an approved vertical slice, with PRD/design, GitHub governance, Docker and actual verification.
- For existing Rust, follow adoption, not re-scaffolding. For either mode, verify explicit test-only database credentials before any test boot or migration.

## 4. PHP Laravel migration mode

1. **M0 assessment:** inventory actual PHP/Laravel/Composer versions, routes, permissions, Eloquent behavior, schema and migration ledger, packages, jobs, sessions, files, frontend, integrations and operations. Capture current behavior and baseline gaps. No tests or scripts before safety review and approval; no production access. Use [assessment](templates/migration-assessment.md) and [compatibility matrix](templates/migration-compatibility-matrix.md). Ask whether migration is worthwhile, and propose keep/defer/reject as alternatives.
2. **M1 design approval:** agree on parity scope, coexistence strategy, source of truth and migration ownership, database engine retention, auth/session transition, side-effect ownership, availability/recovery targets, milestones and stopping conditions. Use [ownership register](templates/migration-ownership.md). Preserve existing schema, IDs, data, URLs and business behavior by default; do not combine a database-engine conversion, frontend redesign or unrelated upgrades with the port. Obtain explicit scope approval before building Rust in an independent workspace.
3. **M2 proof and slices:** establish isolated PHP and Rust baselines with synthetic fixtures; prove the hardest compatibility risks first. Implement approved capability slices, not line-by-line PHP translation. One authoritative writer per capability by default; no uncontrolled dual writes or competing workers/schedulers. Run differential contracts, migration/data reconciliation, authorization and packaged-binary verification. Use [slice issue](templates/migration-issue.md) and [evidence](templates/migration-evidence.md). Never treat matching method names as compatibility proof.
4. **M3 rehearsal:** demonstrate migration ledger handoff, forward compatibility, traffic ownership, queue and webhook handoff, rollback after new writes, backup/restore and recovery on disposable representative data. Use [cutover runbook](templates/migration-cutover.md). Missing critical parity or recovery proof blocks release. Cutover, production credentials, real data export, routing changes and decommission each need explicit separate authorization.
5. **M4 handoff:** close the adoption/migration project when approved scope is accepted or unresolved work is explicitly handed off; no indefinite audit. Keep legacy PHP until rollback window, reconciliation and owner retirement approval are satisfied. Report development-, merge-, cutover- and retirement-readiness separately. Continue via normal issue-driven development.

## 5. Execution and evidence boundaries

Immutable before-state, append-only corrections, exact tested source and merge-candidate revisions, actual exit codes, expected/discovered test inventory, ownership and teardown evidence. Distinguish observed facts, suspected defects, reproduced failures and proposals. A compiler or green CI alone is not parity or release proof. A proposed advisory exception is not approved.

At most two unsuccessful attempts for the same suspected cause without new evidence; a distinct evidenced cause may justify another scoped attempt only within approval, safety, cost and resource limits. Stop for material safety failure or required human action. Record a durable resumable checkpoint. Do not access production, reset persistent databases, expose secret values, change global tools, prune shared caches, push/merge/deploy or change external resources without appropriate authorization.
