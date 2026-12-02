# Docker, testing and delivery contract

This is a proposed engineering standard, not an executable workflow. Validate against the selected Laravel Rust version and actual package scripts. Do not replace working upstream conventions unnecessarily.

## Docker-first
- Development: Compose with a Rust+Node toolchain container, PostgreSQL and only needed worker/services. Hot reload through the native dev command or separate native dev scripts; explicit bind/HMR config; publish web dev ports to loopback by default, no public DB port. Never mount the host Docker socket into application containers. Use an approved persistent workspace; isolate target and node_modules per task or use a controlled cache. Budget Cargo debug/release artifacts, compilation memory, build time and cache ownership. Avoid global pruning and arbitrary timeout inflation.
- Verification: separate run-specific Compose project, DB volume, network and credentials; no dev/production volumes. Explicit allow-listed env without inherited secrets or project .env. Provision every pinned base/service image on a clean runner before any pull-never step. Permit registry egress in dependency/build phase only as needed; prove test isolation and DB access with harmless canaries. Use bounded readiness, process teardown and owned-resource cleanup, including error paths. A worktree or loopback port is not a sandbox.
- Production: multi-stage build with frozen dependencies, Rust release binary and built frontend. Use minimal compatible non-root runtime, needed shared libraries/CA certificates and correct writable storage. Include public/build, resources/views and other assets actually required by the locked framework. Include Node/SSR bundle only if SSR is chosen. Test from a clean image with source/build caches absent. No .env, real APP_KEY, build secrets, test fixtures or compilers in runtime. Use separate migration and runtime identities even when using the same image digest. The binary includes migrations; removing source files cannot disable destructive commands.
- Explicit production bind inside container, private networking, HTTPS ingress, persistent/external storage when needed. Check app debug disabled, stable environment-specific key, secret injection, trusted proxy configuration, sessions and permissions. `/up` is not proof of all schema/DB/worker dependencies; design readiness/release assertions as needed. Restart web and workers together on release; schedule jobs only if used.

## Critical migration and test boundary
Laravel testing documentation says the test builder can load .env and inherit DATABASE_URL unless overridden. Its refresh helper can provision/rebuild numbered databases, and transaction-scoped records may not be visible to a separate worker. Inspect the locked implementation. Enforce target identity before any builder can connect, create, reset or migrate. Never use a dev URL as test fallback. Use a dedicated disposable PostgreSQL cluster with test-only create-database authority; runtime role must not have such privileges. Verify two parallel runs, wrong-target refusal, and cleanup. Do not grant broad administrative rights to the agent on a shared DB. Prefer normal migrate on a brand-new test DB; guard `migrate:fresh`/reset/seed commands separately. Production `--force` is an authorized release-only action, never a workaround for an agent confirmation prompt. Framework docs say migrations are embedded and the runner lacks a distributed lock: enforce a single migration execution per release, compatible rollout order and tested recovery. Verify actual journal semantics, fresh/rerun and previous-schema upgrade (once a prior version exists); do not assume the migration journal stores SQL hashes. Record migration file hashes separately if needed.

## Native commands (examples)
The following are candidate command families; first inspect Cargo.toml, package.json, generated CI and installed docs. Run via approved containers/entrypoints, never against an uncontrolled .env.
```
cargo fmt --all -- --check
cargo check --locked --all-targets
cargo clippy --locked --all-targets -- -D warnings
npm ci
npm run check
npm run types:check
cargo test --locked
npm run build
cargo build --locked --release
```
Use selected Cargo features/targets rather than uncritically enabling every feature. `cargo fmt` without check mutates files; CI should check only. Strict warnings are a fresh-project policy, not a reason to suppress lint. Verify nonzero required test discovery, explicit suites, no unexpected ignored tests, exit status and bounded cleanup. Test dependencies may require compile-time env/assets: derive ordering from build.rs and generated workflow. `cargo test --locked` must use guarded test environment, not an arbitrary developer invocation. `cargo audit` (RustSec) or an equivalent reviewed scanner plus npm advisory scanning, secret/code scanning where supported and image scan: inspect full resolved graph and build/runtime exposure. Pin scanner versions and CI actions; validate vulnerability exceptions (proposed != approved, expiry, rationale, owner and evidence).

## Test layers
| Layer | Acceptance |
|---|---|
| Fast | Rust unit tests, Rust formatting/type/lint, frontend checks, no DB |
| Feature/integration | Native Laravel tests, PostgreSQL, auth/tenant denial, input rejection, state invariants |
| Migration | Actual compiled release command: fresh database, rerun, prior schema with representative data if applicable, expected catalog |
| Browser | Real Inertia routes, CSRF/session/form errors, persisted data, UI states, production assets; no mock-only claim |
| Packaging | Clean runtime image boot, health, asset manifest/URLs, writable storage, executable migration command and no leaked secrets |
| Async (conditional) | Real worker in addition to fakes/sync tests; retry, duplicate and restart behavior; committed DB visibility |

Provide one documented interface, e.g. `./scripts/dev.sh`, `./scripts/check.sh`, `./scripts/verify.sh`; adapt names to project. Do not create duplicate orchestration layers. Full verify includes image and browser checks; where temporarily blocked, report partial local/CI status and retain them as release gates.

## GitHub pipeline
Reuse the canonical issue, label, PR, review and merge templates from the lifecycle skill. Detect unrelated prerequisite commits and stacked PR bases. Discover actual plan, permissions and protections. Verify workflow triggers for task pushes and PR base branches, private checkout permission (`contents: read`), clean-runner image pulls by digest, and exact tested SHA. Least privilege, no untrusted PRs with production credentials, no pull_request_target shortcut. Required aggregate evaluates all mandatory job results and fails on missing/skipped/cancelled/failed jobs. Test a legitimate green candidate and deliberately failing disposable candidate before claiming enforcement; no Restrict updates lockout or direct-push bootstrap shortcut. Separate security scanning from auth tests. Use artifact digest/provenance, SBOM, staged promotion, one-shot migrations and approval for production. Build once, promote the verified artifact. No registry publication or cloud provisioning implicitly authorized.

## PHP migration extension

Keep legacy PHP delivery and rollback artifacts functional while Rust is verified. Use the existing database engine if compatible; PostgreSQL examples above are greenfield defaults, not migration requirements. Separate schema authority, data ownership, queues, scheduler and identity. Test the existing prior schema and ledger; never fake migration history or replay destructive migrations. Use the [migration cutover and recovery contract](migration-cutover.md) and [migration acceptance](migration-acceptance.md).
