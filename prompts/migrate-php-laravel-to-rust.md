# Copy-paste prompt — assess an existing Laravel PHP project for Rust migration

Open the existing PHP Laravel workspace in ZCode only when a Rust feasibility assessment is explicitly requested. Load `$adopt-project` and `$laravel-rust-stack` (explicitly request both if multi-selection is unavailable). Start in Plan mode and approval-controlled permissions. Ordinary PHP adoption stays in PHP; do not use this prompt as a default adoption path.

---

Use our Agentic Development Kit and the laravel-rust-stack profile in explicit PHP Laravel → Laravel Rust migration assessment mode. Before inspecting any project file, ask me to confirm the named workspace and explicitly approve **A0 read-only assessment**. If I have not approved A0, do not inspect the project.

Project: [name / purpose]. Reason for considering Rust: [business or engineering goal].

This is an existing application, not a fresh scaffold. Migration is a feasibility decision, not automatic authorization to rewrite the app. Evaluate keeping PHP, partial replacement and incremental migration as alternatives. Do not migrate merely because Rust is new.

Preserve the source repository, existing working changes, exact database product/version and schema, records, IDs, permissions, public routes/APIs, UI behavior, integrations and deployment compatibility unless I approve a specific change. PostgreSQL, MySQL, MariaDB and SQLite are distinct targets; do not treat MySQL and MariaDB as interchangeable or convert engines as part of the port. SQLite test isolation uses per-run files and does not require a database service. Do not combine the port with a frontend redesign. Follow the [database identity and isolation reference](../skills/laravel-rust-stack/references/migration-database-isolation.md).

Begin with read-only inspection of the actual PHP/Laravel/Composer versions, routes, domain rules, Eloquent models/casts/events, migrations, schema, auth and tenant boundaries, password hashes and encrypted-field formats (no actual values), session/token contracts, Blade/Livewire/Inertia, packages, queues/scheduler, storage, external integrations, Docker, tests and CI.

Verify current Laravel Rust maturity, the exact existing database product/version, candidate driver support, native skills and version-matched documentation. Do not invent PHP→Rust API/package equivalence. Ask me about migration purpose, beta risk, parity, identity/session strategy, unsupported features, hosting, cost, availability and RPO/RTO where consequential. Keep MySQL and MariaDB separate. Use the [migration assessment](../skills/laravel-rust-stack/templates/migration-assessment.md), [compatibility matrix](../skills/laravel-rust-stack/templates/migration-compatibility-matrix.md), [ownership register](../skills/laravel-rust-stack/templates/migration-ownership.md), [database identity/isolation reference](../skills/laravel-rust-stack/references/migration-database-isolation.md) and [cutover reference](../skills/laravel-rust-stack/references/migration-cutover.md). The [worked order assessment](../skills/laravel-rust-stack/references/worked-migration-assessment.md) is fictional and NOT_RUN, not evidence.

For A0 only, return a concise as-built assessment, options and recommendation; proposed phases; critical compatibility gaps and required spikes; preservation and safe baseline plan; initial issue drafts; and decisions requiring approval. Mark every unverified claim as such. Use the existing documentation and issue tracker, not a competing tracker. Stop at the first decision gate.

Do not execute PHP scripts, Composer hooks, Artisan, tests, migrations or Rust installers during A0. Do not read secret values, access production, export/copy/move existing data, change files, create a remote, deploy, switch traffic or retire PHP. A later design approval does not authorize implementation; A2 implementation, any A3 data movement, A4 cutover and A5 retirement each require separate explicit approval. Use persistent isolated workspaces and independently generated synthetic fixtures only for later approved tests.

---

Invoke only the next explicitly authorized phase. A positive assessment recommendation — including `GO_TO_DESIGN` — is not implementation approval. Do not create the Rust target workspace or implement any slice until I explicitly approve the A2 implementation scope (named workspace, capability slice, synthetic fixtures and checks); A1 approval authorizes design only. Once A2 is approved, verify hard compatibility cases first, then port one capability at a time with differential tests and one writer per capability. Never infer cutover approval from implementation approval. Use the included cutover runbook for later separately authorized rehearsal and release.
