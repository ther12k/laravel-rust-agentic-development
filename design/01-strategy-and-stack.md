# Strategy and technology choices

## Positioning

Laravel Rust was introduced in public beta on December 1, 2026, according to the official announcement used in the December 2 design discussion. It is a promising experimental alternative to the Elysia stack: a Rust-native application framework with native models, validation, authentication, policies, migrations, queues/workflows, Inertia integration, test helpers and framework-specific agent skills. Treat release timing and compatibility as a research snapshot; check the current official sources before implementation. The previously discussed six-to-eight-week feedback period is a maintainer target, not a stable-release guarantee.

Do not change an existing application's stack without explicit approval. Evaluate Laravel Rust first in a small internal web application (inventory, asset management or approval workflow), with synthetic data and supervised approval gates. A beta framework is not automatically suitable for production, regardless of performance claims.

## Opinionated defaults, subject to approval

| Layer | Preference |
|---|---|
| Backend | Laravel Rust, with the native Axum/Tokio-based runtime |
| Database | PostgreSQL |
| Models and migrations | Laravel Rust native facilities |
| Frontend | Inertia + React + TypeScript |
| Styling | Tailwind CSS |
| Components | shadcn/ui only if compatible and useful |
| Toolchain | Approved stable Rust, Node LTS, npm, scaffold's Vite Plus tooling |
| Auth and authorization | Native authentication and policies; explicit resource ownership and tenancy |
| Background processing | Native queues/workflows, database-backed initially if justified |
| Tests | Cargo, Laravel feature/integration helpers, Playwright |
| Containerization | Docker + Docker Compose, required |
| Delivery | GitHub Actions, issue/PR workflow and protected merge where supported |

The installation documentation at the research snapshot specified Rust 1.99 or later, Node.js LTS and Git. This is not a pinned toolchain selection. Research exact versions, compiler features, system libraries, frontend peer constraints and container architecture after discovery. Record approved selections and preserve Cargo.lock and package-lock.json. Use compatible stable toolchains and an explicitly accepted Laravel beta. Do not upgrade the host just to satisfy a containerized build.

## Avoid conflicting abstractions

Use Laravel's generated skeleton and native conventions. Do not install Drizzle, Prisma, Eden, a separate SPA router/cache, PHP Artisan, or custom auth/crypto by default. Inertia can serve browser workflows directly without a standalone JSON API for every page. Native clients and external consumers may justify explicit versioned APIs. Add services, Redis, SSR, Reverb, queues, schedulers or microservices only when supported by the product requirements. Where async work is required, verify retry, idempotency, cancellation, transaction visibility and crash recovery rather than relying on fakes alone.

## Tradeoffs compared with Elysia

| Concern | Elysia preference | Laravel Rust option |
|---|---|---|
| Existing team familiarity | Established | Learning required |
| Maturity in our projects | More established | Newly released beta |
| Backend typing | TypeScript + runtime validation | Rust + typed framework APIs |
| Framework conventions | Team establishes them | More native conventions |
| Web frontend | Vite React SPA + API | Inertia React by default |
| Auth/jobs | Additional integration | Native framework facilities |
| Agent guidance | Kit and project instructions | Kit plus official framework skills/docs |
| Build resources | Generally faster TS iteration | Higher compile-time and disk budget |
| Intended first use | Existing and familiar projects | Small experimental greenfield project |

## Required compatibility record

Capture source links and date, framework/CLI/skeleton revisions, toolchains, Cargo feature flags, lockfiles, image digests and architecture, known breaking changes, supported environments, beta-risk decision and actual validation evidence. Clearly separate proposed compatibility from executed compatibility checks. No floating `latest` installation in routine development or CI. See the [native engineering contract template](../skills/laravel-rust-stack/templates/engineering-contract.md).

## Brownfield exception: PHP Laravel migration

The stack table is for greenfield projects. For an existing PHP Laravel system, keep the exact database product/version and UI contracts by default; do not force PostgreSQL or Inertia. The research snapshot lists PostgreSQL, MySQL, MariaDB and SQLite drivers, but this does not guarantee schema or package compatibility. Treat MySQL and MariaDB separately; SQLite test isolation uses per-run files and needs no database service. Assess driver/version support, auth/session/encryption, package replacements, schema/ledger ownership and recovery before approving a port. See the [migration strategy](08-php-laravel-migration-strategy.md) and [database isolation contract](../skills/laravel-rust-stack/references/migration-database-isolation.md).
