# Experimental pilot, acceptance and handoff

## Scope

Evaluate one small new web application with synthetic data and explicit beta acceptance. Keep existing applications and their infrastructure out of this pilot. Avoid repeating a comprehensive acceptance suite for every small documentation change. Exercise changed behavior, meaningful negative cases and one full engineering foundation rather than only first-turn instruction compliance.

The [LR-01–LR-10 acceptance reference](../skills/laravel-rust-stack/references/acceptance.md) is included with the skill. None of those scenarios have been executed for this design.

| Area | Evidence required before acceptance |
|---|---|
| Discovery | Approved PRD, stack and beta-risk decision; no premature scaffold |
| Agent skills | Actual installed discovery/reference access; upstream guidance preserved |
| Docker | Clean setup, hot reload, locked toolchains, independent resource ownership |
| Test safety | Wrong-target/missing-config rejection, parallel isolation, actual cleanup |
| Real feature | Validation, access denial, persistence and real Inertia browser assertions |
| Migrations | Packaged normal runner, fresh/rerun, actual prior upgrade when applicable |
| Production artifact | Image content, non-root runtime, assets/views, storage, startup/health |
| CI | Actual clean runner, scanning, fail-closed aggregate, authorized governance checks |
| Optional async / SSR | Real selected processes, restart/retry as relevant, or N/A with reason |
| Handoff | Exact revision, actual evidence, remaining blockers and next approved task |

## Readiness is not a single green result

| State | Definition |
|---|---|
| Development-ready | Safe reproducible local development, meaningful local verification, approved task workflow |
| Merge-ready | Candidate-specific required CI, scope review, unresolved risk handled, authorized integration |
| Release-ready | Actual packaged artifact, browser, migration, security, operational and deployment acceptance |

When the minimum safe foundation is established, transfer outstanding work to the canonical backlog and end initialization/adoption. Do not require every technical debt item before starting normal issue-driven work. Do not declare a blocked foundation complete.

## Evidence and checkpoints

Record task, issue, repo, branch, workspace, exact tested revision, skill identity and model/execution mode where available, environment, fixture identity, approval scope, commands, exit codes, results, artifacts, residual risk and cleanup. Distinguish captured evidence from agent reports. Use PASS, FAIL, BLOCKED, NOT_RUN or narrowly approved SKIPPED; partial observations do not prove a full scenario. Preserve original evidence; add correction records. Never claim generated config or planned checks ran. Headless instruction tests do not establish native ZCode permission enforcement.

For long-running work, maintain one concise durable checkpoint and resume after validating the state. Do not keep creating planning documents. Keep architecture/PRD/decisions consistent; no unsupported references to nonexistent verification evidence. A failed check remains visible. If the agent reaches an unavailable tool, resource or required human decision, stop proportionally and report the exact next action.

## Known limitations of this package

The design is based on the December 2, 2026 research snapshot and lessons reported from an earlier pilot. It does not include a runnable application, pinned working dependency matrix, executable Dockerfile, validated CI workflow, live marketplace integration, or test results. All suggested commands and filenames need verification against the actual generated scaffold. Mermaid diagrams are editable source, not render-tested images. Existing framework/version claims should be rechecked before implementation.

## Migration pilot extension

For explicit PHP migration, include the LM scenarios from [migration acceptance](../skills/laravel-rust-stack/references/migration-acceptance.md) and per-engine checks from the [database isolation reference](../skills/laravel-rust-stack/references/migration-database-isolation.md). Development-ready does not mean cutover-ready. Critical compatibility, ownership, recovery and security gates must pass before switching live traffic; data movement, cutover and legacy retirement each require separate approval. All migration scenarios remain NOT_RUN. Any future behavioral evidence is bounded to one supervised greenfield pilot and one isolated synthetic same-engine migration slice, each with its own phase-specific approval; this documentation update runs neither.
