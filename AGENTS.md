# Repository guidance

This repository is the editable source of `skills/laravel-rust-stack/`. Keep the skill self-contained: resolve its references and templates inside the skill directory, and do not add executables or symlinks to the package. The Kit's future generated copy is not a second editing location. See the [distribution contract](design/07-marketplace-integration.md).

- Keep Laravel Rust experimental and opt-in; the Kit recommends Elysia by default. Keep fresh initialization, existing Rust adoption without re-scaffolding, and explicit PHP migration assessment distinct. Ordinary PHP adoption stays PHP. Preserve native Laravel guidance.
- Preserve the existing PHP application's database engine by default. Require distinct approvals for feasibility assessment, implementation, data movement, cutover and retirement. Keeping PHP is a valid recommendation. See the [migration strategy](design/08-php-laravel-migration-strategy.md) and [delivery reference](skills/laravel-rust-stack/references/delivery.md).
- Mark examples synthetic and unexecuted unless backed by actual evidence. Report static checks, installed skill invocation, framework execution and same-engine migration acceptance separately. Do not bootstrap an application, start databases or run Cargo for this repository's docs check.
- Follow [CONTRIBUTING.md](CONTRIBUTING.md) for issues, branches, PRs and validation. Do not commit `.env` files, credentials, database dumps or private project data; use sanitized examples and placeholder-only `.env.template` files when needed. See [SECURITY.md](SECURITY.md).
- Get approval before publishing issues or PRs, changing settings, merging, releasing, editing the Kit, or changing licensing. An approved implementation does not authorize those actions.
