# ZCode and agent architecture

## Lifecycle vs framework knowledge

```mermaid
flowchart TD
    K[Agentic Development Kit: discovery, governance, verification] --> I[initialize-project]
    K --> A[adopt-project]
    I --> S{Approved stack preference}
    S --> E[Elysia default]
    S --> L[Laravel Rust experimental profile]
    S --> C[Other approved stack]
    L --> N[Native Laravel skills and locked-version docs]
    E --> W[Normal issue-driven development]
    N --> W
    C --> W
    A --> W
    W --> F[work-on-issue: proposed companion, if available]
```

Do not build another generic lifecycle skill or fixed starter. The Laravel Rust companion supplies stack-specific preferences and guards; the installed lifecycle skill owns discovery and approval gates. `work-on-issue` is a roadmap item from our wider design, not a claim that the current published plugin includes it. If the required lifecycle skill is unavailable, report that blocker.

## Official framework skills

The generated framework guidance at the design snapshot included `.agents/skills/` and seven skills:

| Skill | Scope |
|---|---|
| `writing-laravel-rust-apps` | Application structure and framework conventions |
| `database-and-models` | Native models, queries and migrations |
| `validation-and-input` | Typed request input and validation |
| `auth-and-authorization` | Sessions, authentication and policies |
| `queues-and-workflows` | Background jobs and durable workflows |
| `testing-laravel-rust-apps` | Feature tests, factories and fakes |
| `inertia-frontend` | Inertia frontend conventions |

Use version-matched docs bundled with the locked framework crate. Inspect any helper script before running it (for example, the upstream docs-path helper if present). ZCode documentation states support for `.agents/skills`; verify the installed client discovers and loads those skills. If not, use explicit approved file references. Do not duplicate official guides under `.zcode/skills/` or search private caches/session histories to find them.

## Authority and responsibilities

| Source | Responsibility |
|---|---|
| Approved owner decisions | Product scope and consequential authorization |
| Agentic Development Kit | Task workflow, safety, planning, review, CI and evidence |
| Root project AGENTS.md | Actual commands, business invariants, module boundaries |
| Native Laravel skills and locked-version docs | Framework APIs and implementation conventions |
| GitHub issue / approved task contract | Current scope, dependencies and acceptance criteria |

Preserve generated AGENTS.md and native skills. Add concise project-specific governance after reviewing conflicts. A repository instruction cannot expand the agent's actual permissions. Use approval-controlled mode, least-privilege credentials, no production credentials in the coding environment, and a read/search-only reviewer when appropriate.

## Operating rules for pilot projects

- Validate repository, branch and absolute workspace before writes. Keep durable task worktrees and preserve dirty original worktrees. A worktree is not a security sandbox.
- Record disk, memory, ports, concurrent workloads, permitted network access and run-owned resource identifiers. No global Docker/Cargo pruning.
- Stop repeated unsuccessful attempts after two attempts against the same suspected cause; new evidence may justify a distinct scoped attempt inside authorization and resource limits.
- Distinguish observed facts, suspected defects, reproduced failures, proposals and unknowns. Record commands, true exit codes, test inventory, exact SHA and cleanup. Keep immutable pre-run evidence and append corrections.
- Do not inspect unrelated projects, private transcripts or internal application databases. Do not assume silence authorizes action.
- Keep a durable checkpoint on interruption: task/issue, approved scope, branch and revision, workspace, phase, completed and remaining actions, approvals, test results, blockers and exact next action. Resume by checking current state, not repeating discovery.

Use the existing [skill entry point](../skills/laravel-rust-stack/SKILL.md) and [framework contract](../skills/laravel-rust-stack/references/framework.md) for the actual installable instructions.

## Explicit migration mode

Ordinary adoption of an existing PHP repository stays in PHP. Use `adopt-project` with laravel-rust-stack for a PHP→Rust assessment only when explicitly requested and approved as read-only. Loading the Rust profile or choosing adoption is not consent to port. Existing Rust adoption preserves the app and does not re-scaffold. After separately approved implementation, build the target in a separate persistent workspace and use native Rust skills. Preserve PHP's existing instructions and tests. See the [migration strategy](08-php-laravel-migration-strategy.md), [migration lifecycle](../skills/laravel-rust-stack/references/migration.md) and [database identity and isolation guidance](../skills/laravel-rust-stack/references/migration-database-isolation.md).
