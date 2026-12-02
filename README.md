# Laravel Rust — Agentic Development Design v2

**Research snapshot:** 2026-12-02 · **Status:** experimental design/profile, not runtime-validated.

This repository contains the v2 design and the standalone Markdown skill for Laravel Rust initialization, adoption, and explicit PHP Laravel migration assessment. It is not an application starter, automatic converter, or published marketplace release.

## Choose your mode

| Your project | Skills and prompt |
|---|---|
| Fresh Laravel Rust | Explicitly opt in to the experimental profile with `initialize-project` and `laravel-rust-stack`; use the [initialization prompt](prompts/initialize-laravel-rust.md). |
| Existing Laravel Rust | Use `adopt-project` with `laravel-rust-stack` for a scoped adoption. Preserve the application and its native guidance; do not re-scaffold. |
| Existing PHP Laravel | Ordinary `adopt-project` stays PHP. Only an explicit request and approval start the read-only [migration assessment](prompts/migrate-php-laravel-to-rust.md) with `laravel-rust-stack`. |

Elysia remains the Kit's recommended default. Docker-first engineering remains standard, without requiring a PostgreSQL service for migration. Preserve the existing PHP application's database engine, business behavior and source repository by default. Keeping PHP is a valid outcome. See the [synthetic, unexecuted worked assessment](skills/laravel-rust-stack/references/worked-migration-assessment.md).

## Design reading order

- [Strategy and stack](design/01-strategy-and-stack.md)
- [Agent architecture](design/02-agent-architecture.md)
- [Fresh initialization](design/03-project-initialization.md)
- [Docker and deployment](design/04-docker-and-deployment.md)
- [Testing and CI/CD](design/05-testing-and-ci-cd.md)
- [Acceptance and handoff](design/06-acceptance-and-handoff.md)
- [Marketplace integration](design/07-marketplace-integration.md)
- [PHP migration strategy](design/08-php-laravel-migration-strategy.md)
- [Migration architecture and compatibility](design/09-migration-architecture-and-compatibility.md)
- [Migration execution and release](design/10-migration-execution-and-release.md)
- [Official sources](design/sources.md)

## Install the included skill

Copy the entire [skill directory](skills/laravel-rust-stack/README.md) into a supported user or project `.zcode/skills/` or `.agents/skills/` root. Refresh discovery and invoke `laravel-rust-stack` in a new task. Open resources from the skill directory, not the application root. Leave native Laravel skills and `AGENTS.md` in place. The canonical source is here; the [proposed Kit bundle](design/07-marketplace-integration.md) will use a pinned generated copy, not an independent editable skill. It is not yet shipped.

## Validation scope

The distributable skill is Markdown-only. This repository also contains tooling for the static `docs-package` checks; see [Contributing](CONTRIBUTING.md#static-verification). Report static package checks, live ZCode invocation, Laravel Rust runtime execution and same-engine migration compatibility separately. Mermaid syntax checking does not prove rendering. No live invocation, framework build, database run, parity check or deployment is established by this design. Acceptance scenarios are `NOT_RUN`; verify exact versions and current docs for any real project.

## License

This repository is licensed under the [MIT License](LICENSE) (`MIT`). Standalone archives and generated Kit distributions must carry the applicable license text, copyright attribution, and any required third-party notices.
