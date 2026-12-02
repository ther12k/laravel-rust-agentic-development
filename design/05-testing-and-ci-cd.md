# Verification, security and GitHub CI/CD

## Standalone docs-package validation

This repository's `docs-package` checks the standalone Markdown and skill, not an application. Follow [CONTRIBUTING.md](../CONTRIBUTING.md#static-verification) to run the same checks and negative fixtures locally. CI reports the stable job on PRs to `main` and pushes to `main`, without path filtering. No framework code, Docker, Cargo or databases are needed. Mermaid grammar checking does not prove rendering. Structural checks and limited redacted credential/private-file checks do not prove semantic migration policy or exclude all sensitive data; human review is required.

Report four independent evidence classes: static package and policy review, installed ZCode invocation and reference access, actual Laravel Rust framework execution, and same-engine PHP migration compatibility (including parity and rollback). Passing one class does not establish another or prove production readiness. A local pass is not a hosted Actions run, and a workflow file is not branch-protection enforcement.

## Database safety before any framework test boot

The version of Laravel Rust described in the research snapshot can load `.env` settings into test configuration, including `DATABASE_URL`. Its refresh helper can create/rebuild numbered test databases. Inspect the selected implementation. Validate the configured disposable endpoint or file against the run manifest **before connecting**, then verify the active target through a non-mutating probe before framework boot or mutation. Use independent test credentials against an isolated, disposable server for a server engine, or a per-run disposable file or directory for SQLite, as described in the [delivery reference](../skills/laravel-rust-stack/references/delivery.md). Guard reset, refresh, seed and `laravel migrate:fresh`; do not invoke destructive commands against persistent data. Separate runtime, migration and test administration privileges. `--force` is a release-only authorized action, not an agent permission bypass.

Prove wrong-target refusal, missing-configuration failure, parallel isolation and cleanup on success and failure. Native transaction-scoped test data may not be visible to real queue workers: use an appropriate committed fixture and test real worker behavior when required.

## Verification matrix

| Suite | Example acceptance |
|---|---|
| Fast/static | Rustfmt, Cargo check, Clippy, frontend lint/type checks; no DB |
| Unit | Native Rust tests without DB |
| Feature/integration | `#[laravel::test]` where supported, selected real database engine (PostgreSQL is the greenfield preference), typed validation, access denial, transactions and constraints |
| Migration | Normal runner against the selected engine: fresh and rerun in disposable fixtures; prior-schema and ledger upgrades when applicable; verify resulting schema and journal |
| Browser | Playwright against actual Inertia routes; input, session/CSRF, persistence, loading/empty/error behavior |
| Security | Auth and resource isolation regressions plus separate dependency/code/secret/image scanning |
| Image | Production binary, assets, health, permissions, storage, migration execution |
| Async (conditional) | Real worker plus fakes, retries, duplicate delivery, crash/restart |

Candidate native command families (verify exact scaffold scripts and feature/target selection before use):

```bash
cargo fmt --all -- --check
cargo check --locked --all-targets
cargo clippy --locked --all-targets -- -D warnings
npm ci
npm run check
npm run types:check
# Only after the test database guard and isolated environment are ready:
cargo test --locked
npm run build
cargo build --locked --release
```

These commands are examples, not an installation script. Determine build ordering from generated config and build.rs; frontend assets or compile-time environment may be required before Rust compilation. Do not enable every feature blindly. Avoid formatting mutations in CI and avoid disabling warnings to get green checks. Define a small common Docker-first interface such as dev/check/test/integration/migrations/browser/verify/build using the project's native tools. Reuse entrypoints in CI. Fast checks do not need a database. Explicitly classify test inventory, reject zero required tests or unexpected skips, propagate actual exit codes and cleanup failures. Reuse unchanged-revision evidence only where environment and requirements match; rerun relevant checks and required CI after a changed integration candidate.

## Application CI design (not this repository's workflow)

```mermaid
flowchart TD
    P[Task push or pull request on actual allowed base] --> S[Provision pinned clean runner dependencies and images]
    S --> R[rust-static]
    S --> F[frontend]
    S --> U[unit]
    S --> I[integration]
    S --> M[migration]
    S --> A[security and dependency advisories]
    S --> B[browser]
    S --> C[production image]
    R --> G[ci-required]
    F --> G
    U --> G
    I --> G
    M --> G
    A --> G
    B --> G
    C --> G
    G --> O[Reviewed and authorized protected merge]
```

The job names are illustrative, not executable YAML. Build a fail-closed aggregate with an always-run evaluation of every mandatory result, rejecting failure, cancellation, missing results and unexpected skips. Security regression tests and advisory scans are distinct. Do not mark unavailable image/browser checks green; retain them as release requirements and explicitly disclose any temporary approved partial CI contract.

### Clean-runner bootstrap lessons

- Discover GitHub plan, repository visibility, actual permissions, existing Actions policy and protection capabilities. A workflow file does not prove remote CI or enforcement.
- Configure push and pull_request filters for actual task/stacked-PR base branches; PR branches filters refer to the base. A push-triggered workflow may run before integration into the default branch. Do not bypass the PR workflow with a direct-push shortcut.
- Use least-privilege `contents: read` for private-repository checkout where required. Pin reviewed actions to full SHAs or equivalent supported immutable policy. No privileged execution of untrusted PR code with production secrets.
- Provision digest-pinned dependencies/images explicitly on clean runners before using pull-never. Confirm platform/digest compatibility. Capture event, SHA, job statuses and aggregate.
- Test a legitimate green candidate and a deliberately failing disposable candidate. Verify normal authorized merge and refusal of prohibited direct pushes/failing candidates where separately authorized. Do not configure Restrict updates in a way that blocks every legitimate merge.

## Supply-chain policy

Lock Rust/npm dependency graphs, pin scanners and toolchains. Use RustSec/Cargo audit or suitable reviewed equivalent, npm advisory scanning, secret scanning, code analysis where supported and image scanning. Review every resolved version and dependency path, not merely top-level packages. Build scripts and procedural macros execute during compilation. Assess development, CI, build and actual runtime image exposure. Lack of a marker in a frontend bundle is not proof that a package is absent from runtime.

A proposed security exception is not approved. Record advisory ID, exact affected version/path, exposure, mitigation, accountable owner, explicit approval and expiry. Proposed/rejected/expired exceptions must not silently suppress a finding. Separate safely reviewable security fixes from unresolved risks without claiming complete remediation.

## GitHub task and delivery contract

For applications using the Kit, use its canonical issue, label, PR and merge templates rather than introduce a competing tracker. Standalone repository contributions follow [CONTRIBUTING.md](../CONTRIBUTING.md). Defaults: feature, bug and engineering-task forms; priority and risk separate; optional area labels; status in Projects or fallback labels, not both. Issue acceptance criteria map to actual tests/evidence. Use short-lived task branches, scoped commits, draft PRs, independent review appropriate to risk and owner-authorized merge. Squash is the default, with a deliberate ancestry-preserving exception when needed for stacked PRs. Detect local-only prerequisite commits and retarget safely after dependency merges; do not force-push or alter a dirty original checkout without authorization.

Keep local verification, actual GitHub workflow execution, branch-protection enforcement and release readiness distinct. Use separate release/deployment workflows and credentials; publish only after approval. See the [delivery reference](../skills/laravel-rust-stack/references/delivery.md).

## PHP→Rust migration extension

Keep PHP CI active. Preserve the existing database engine by default. Compare equivalent synthetic fixtures in independent, version-appropriate PostgreSQL, MySQL, MariaDB, or SQLite targets as applicable, and verify shared-schema coexistence separately. Test prior-schema and ledger upgrades, identity/crypto, jobs, storage, authorization, real UI/API parity and recovery after new writes. Use [migration acceptance](../skills/laravel-rust-stack/references/migration-acceptance.md) in addition to applicable application checks. No automatic engine conversion or inferred equivalence.
