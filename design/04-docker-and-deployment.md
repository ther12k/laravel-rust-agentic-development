# Docker, runtime packaging and deployment design

Docker is mandatory for development, verification and production packaging. The host need not have the selected compiler or Node version installed. Use persistent task workspaces, run-owned resources, pinned toolchain/service images and a clean-checkout setup.

## Development topology

```mermaid
flowchart TD
    B[Browser on developer host] -->|Published loopback dev ports| L
    subgraph D[Docker Compose development project]
        subgraph C[Toolchain container or separate dev services]
            L[Laravel Rust development process]
            V[Vite Plus frontend process / HMR]
        end
        L --> P[(PostgreSQL on private network)]
        C --- W[Persistent source workspace]
        C --- R[Scoped Cargo target and npm cache]
        P --- S[Persistent development DB volume]
    end
    B -->|HMR when needed| V
```

Use explicit binding and HMR configuration. Default host-published development ports to loopback; do not publish PostgreSQL by default. Never mount the host Docker socket into application containers. Use scoped Cargo artifacts to reduce build time without sharing writable task state accidentally. Budget compiler memory, disk and build time; report genuine capacity blockers.

## Verification topology

```mermaid
flowchart LR
    A[Approved clean source revision] --> B[Locked dependency / build phase]
    B --> V[Isolated verification runner]
    subgraph T[Unique run-owned test environment]
        V --> P[(Disposable PostgreSQL)]
        V --> E[Browser and image smoke tests]
    end
    V --> H[Evidence and actual exit codes]
    H --> C[Owned-resource cleanup]
```

Build/dependency phases may need registry egress; restrict test-phase egress according to requirements and verify it with harmless canaries. No inherited `.env`, persistent developer data, production credentials, shared database or silent fallback. Prove two concurrent runs cannot share DB resources. Use unique Compose project and volume identity, bounded readiness and teardown, and fail if mandatory cleanup fails.

## Production topology

```mermaid
flowchart TD
    I[HTTPS ingress] --> A[Non-root Laravel Rust application]
    subgraph R[Production deployment]
        A --> D[(PostgreSQL / persistent data)]
        M[One-shot migration job] --> D
        Q[Optional queue worker] --> D
        A --- S[Required writable storage / external storage]
        X[Verified immutable application image digest] -. same artifact .-> A
        X -. same artifact .-> M
        X -. when enabled .-> Q
    end
```

Build with a multi-stage Dockerfile. The runtime must contain the compiled release binary, appropriate system libraries/CA certificates, built frontend assets and manifest (including public/build if required), server views (including resources/views if required) and other locked-framework assets. Use writable storage only where required. Include Node and SSR bundle only when SSR is approved. Ensure app debug is disabled, the production key is injected securely, proxies and HTTPS are configured correctly, and web/worker release versions are compatible. Do not copy source caches, test fixtures, compilers or secret files into the runtime image unnecessarily.

Laravel Rust's migrations are embedded in the compiled executable according to the framework docs used in this design. That can simplify packaging relative to an external migration toolchain, but does not make destructive commands disappear. Separate runtime and migration DB credentials; enforce a single authorized migration operation per release, because the documented runner lacks a distributed lock. Verify migration semantics for the locked release. Do not run migrations on every replica boot. Require compatible rollout order, reviewed migrations and tested backup/recovery. Application rollback does not restore deleted database data.

## Release gate

- Build and test the actual non-root production image, not only Cargo or a dev server.
- Assert startup, liveness, DB readiness as required, assets and views, storage permissions, normal API/web behavior and absence of leaked secrets/build tools.
- Run the packaged executable's normal migration command against a fresh disposable DB, rerun and verify actual schema/journal; test upgrade from a real prior schema when it exists. Never invent a previous release.
- Test actual worker or SSR process where selected, in addition to fakes.
- Record source revision and immutable image digest, SBOM, scan results, approved exceptions and supported provenance/attestations.
- Promote the same tested artifact through staging and production, with separate authorized credentials and deployment acceptance. No automatic publication, cloud provisioning or production deployment during initialization.

See the [delivery reference](../skills/laravel-rust-stack/references/delivery.md) for the installed agent's detailed contract.

## PHP coexistence and recovery extension

Do not remove the legacy PHP image or migration runner simply because a Rust image builds. Preserve the existing engine, schema authority and rollback artifact. Use capability-specific writer, queue and routing ownership. Test new-write readability in PHP before assuming traffic rollback is safe. See [migration execution and release](10-migration-execution-and-release.md).
