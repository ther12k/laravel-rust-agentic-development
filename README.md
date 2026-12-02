# Laravel Rust — Agentic Development Design v2

**Research snapshot:** 2026-12-02 · **Status:** experimental design/profile, not runtime-validated.

This is the updated full Markdown package, including the original greenfield design, an installable ZCode companion skill, and a new explicit PHP Laravel → Laravel Rust migration workflow. It is not a generated application, automatic converter, fixed starter or published marketplace release.

## Choose your mode

| Your project | Skills and prompt |
|---|---|
| Fresh Laravel Rust | `initialize-project` + `laravel-rust-stack`; [initialize](prompts/initialize-laravel-rust.md) |
| Existing Rust | `adopt-project` + `laravel-rust-stack`; scoped adoption request |
| Existing PHP Laravel | `adopt-project` + `laravel-rust-stack`; [migration assessment](prompts/migrate-php-laravel-to-rust.md) |
| Plugin maintenance | [maintainer handoff](prompts/integrate-into-agentic-development-kit.md) |

Elysia remains the recommended default in the broader kit. Rust beta acceptance and explicit migration consent are required; do not migrate any existing application implicitly. Docker-first engineering remains standard. PHP migration preserves the existing database engine, business behavior and source repository by default. The correct outcome may be to retain PHP.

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

Copy the entire [skills/laravel-rust-stack/](skills/laravel-rust-stack/README.md) directory into `~/.zcode/skills/` or `<project>/.zcode/skills/`. Keep references and templates together. Refresh skills, open a new task and verify discovery. Load alongside the existing Agentic Development Kit lifecycle skill. Reconcile existing local/plugin duplicates before testing. Do not replace the Laravel-generated native skills. The profile includes four migration references and six migration templates in addition to existing framework guidance. No executable installer, app code, global hooks, credentials or migration scripts are included.

## Validation scope

All deliverables are Markdown. Original greenfield guidance is retained with migration-mode clarifications. Official documentation was consulted for current database-driver support and migration-related APIs; the proposed PHP/Rust compatibility and cutover workflow has not been executed. Relative references, skill frontmatter, code-fence consistency, ZIP integrity and standalone skill contents are statically checked. Validation did not include Laravel builds, Mermaid rendering, real migrations, Docker runs, native ZCode skill invocation or production deployment. All acceptance scenarios start NOT_RUN. Verify exact versions and current documentation for every actual project.
