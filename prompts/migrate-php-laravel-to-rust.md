# Copy-paste prompt — assess an existing Laravel PHP project for Rust migration

Open the existing PHP Laravel workspace in ZCode. Load `$adopt-project` and `$laravel-rust-stack` (explicitly request both if multi-selection is unavailable). Start in Plan mode and approval-controlled permissions.

---

Use our Agentic Development Kit and the laravel-rust-stack profile in explicit PHP Laravel → Laravel Rust migration assessment mode.

Project: [name / purpose]. Reason for considering Rust: [business or engineering goal].

This is an existing application, not a fresh scaffold. Migration is a feasibility decision, not automatic authorization to rewrite the app. Evaluate keeping PHP, partial replacement and incremental migration as alternatives. Do not migrate merely because Rust is new.

Preserve the source repository, existing working changes, database engine/schema, records, IDs, permissions, public routes/APIs, UI behavior, integrations and deployment compatibility unless I approve a specific change. Do not combine the port with database-engine conversion or a frontend redesign.

Begin with read-only inspection of the actual PHP/Laravel/Composer versions, routes, domain rules, Eloquent models/casts/events, migrations, schema, auth and tenant boundaries, password hashes and encrypted-field formats (no actual values), session/token contracts, Blade/Livewire/Inertia, packages, queues/scheduler, storage, external integrations, Docker, tests and CI.

Verify current Laravel Rust maturity, supported drivers, native skills and version-matched documentation. Do not invent PHP→Rust API/package equivalence. Ask me about migration purpose, beta risk, parity, identity/session strategy, unsupported features, hosting, cost, availability and RPO/RTO where consequential. Use the migration assessment, compatibility matrix, ownership and cutover references in the profile.

Return a concise as-built assessment, options and recommendation; proposed migration phases; critical compatibility gaps and required spikes; preservation and safe baseline plan; initial issue drafts with parity and negative tests; decisions requiring approval. Mark every unverified claim as such. Use our existing documentation and issue tracker, not a competing tracker.

Do not execute PHP scripts, Composer hooks, tests, migrations or Rust installers before applicable approval. Do not read secret values, access production, copy production data, change files, create a new remote, deploy, switch traffic or retire PHP. Use persistent isolated workspaces and disposable synthetic data for later approved tests. Stop after the first decision gate.

---

After approval, invoke only the next authorized phase. The agent should create a separate Rust workspace, verify hard compatibility cases first, then port one capability at a time with differential tests and one writer per capability. Never infer cutover approval from implementation approval. Use the included cutover runbook for later separately authorized rehearsal and release.
