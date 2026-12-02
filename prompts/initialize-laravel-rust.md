# Copy-paste prompt — Initialize a Laravel Rust project in ZCode

Use this prompt only for a genuinely fresh Laravel Rust project. Select `initialize-project` and `laravel-rust-stack` in a new task (or explicitly ask the agent to load both). For an existing Rust project, use adoption without re-scaffolding. Ordinary adoption of a PHP Laravel project stays in PHP; only use the separate [PHP migration assessment prompt](migrate-php-laravel-to-rust.md) when explicitly requesting that read-only assessment.

---

Initialize a fresh web application using our Agentic Development Kit and the laravel-rust-stack profile.

Project name: [project name]

Product idea: [describe the product]

Preferred stack:
- Laravel Rust
- PostgreSQL
- Inertia + React + TypeScript
- Tailwind CSS
- Docker and Docker Compose
- GitHub Actions

Use Laravel Rust's official generated application structure, built-in agent skills, native authentication, models, migrations, validation and testing conventions.

Research the current framework beta, compatible Rust and Node toolchains, frontend tooling and dependency versions. Present beta-related risks and obtain explicit approval before implementation.

Use our interactive discovery, PRD, architecture, ERD, sequence diagrams, deployment design, GitHub governance and engineering acceptance procedures.

Preserve the official Laravel AGENTS.md and framework skills. Extend them with our engineering standards rather than replacing them.

Establish test isolation for the approved engine before running any application test or migration. PostgreSQL is the fresh-project preference; if SQLite is explicitly selected, use a unique per-run file and do not require a database service. For an existing PHP migration, follow the [engine-specific identity and isolation contract](../skills/laravel-rust-stack/references/migration-database-isolation.md) instead of assuming PostgreSQL.

Keep Docker mandatory. Verify actual production image contents, frontend assets, application startup and compiled migration commands.

Do not introduce external services, Redis, SSR, workers or complex architecture unless the requirements justify them.

Begin with discovery and read-only inspection. Ask me about consequential decisions and stop at the first approval gate.

---

No installation, remote changes or application scaffolding is authorized by this first prompt. Fill project details before sending. Keep Plan mode and Ask before changes enabled and review the proposed tool operations.
