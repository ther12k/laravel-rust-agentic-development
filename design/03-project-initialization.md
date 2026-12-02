# Fresh project initialization and documentation

Start in Plan mode and Ask before changes. Inspect only the intended workspace and available tools. Ask small adaptive question groups; do not repeat answered questions or treat unapproved defaults as decisions.

```mermaid
flowchart TD
    D[Discovery interview] --> P[Draft PRD and UX]
    P --> G1{Gate 1: Product approval}
    G1 -->|Revise| P
    G1 -->|Approved| T[Compatibility research and system design]
    T --> R[Roadmap and contra-review]
    R --> G2{Gate 2: Engineering scope approval}
    G2 -->|Revise| T
    G2 -->|Approved| B[Native scaffold and Docker foundation]
    B --> V[Verification and clean-runner CI]
    V --> G3{Gate 3: Foundation acceptance}
    G3 -->|Blocked or failed| H[Record blocker or scoped remediation]
    G3 -->|Accepted| W[Normal issue-driven development]
```

## Discovery and approval

Establish users, problem, MVP, measurable success, non-goals, workflows, business rules, roles, permissions, tenancy, sensitive data, accessibility, target scale, storage and integration needs. Ask whether web-only Inertia suffices or external/native clients need APIs; whether jobs, workflows, SSR or real-time facilities are necessary; and whether the beta risk is acceptable. Resolve hosting, budget, database, backup, CI provider, repository permissions and allowed remote actions when they materially affect design. Do not invent targets, licenses or production authorization.

Use CONFIRMED, RECOMMENDED, OPEN, DEFERRED and DELEGATED decisions. Distinguish approval to prepare a plan from approval to execute it. Product acceptance precedes architectural commitments; a technical design may propose alternatives while unresolved decisions remain visible.

## Required deliverables

| Deliverable | Content |
|---|---|
| PRD | Goals, MVP/non-goals, users, stable requirement IDs, acceptance criteria, business rules, NFRs, failure and recovery paths |
| UI/UX | Screen inventory, information architecture, navigation, responsive and accessibility guidelines, key user flows |
| System design | Context, application components, trust boundaries and module responsibilities |
| Data design | ERD, ownership, constraints, transaction and migration strategy |
| Sequences | Critical user journeys, auth/denial, data flows, failures, async paths where relevant |
| Deployment | Development, CI and production topology; ingress, storage, secrets, migration order, backup and recovery |
| Decision record | Approved choices, open/deferred decisions and consequential ADRs |
| Engineering contract | Selected toolchains, commands, tests, Docker, CI, evidence and permissions |
| Roadmap | Small issue slices, dependencies, risk, acceptance and verification |
| Handoff | Actual results, source revisions, limitations, blockers and next task |

Keep docs living and proportional. Reuse the kit templates rather than generate competing PRDs or trackers. Use editable Mermaid and validate its syntax and consistency. Diagrams below illustrate the design, not the requirements of an already approved application.

## Expected repository layout

```text
my-laravel-rust-app/
├── .agents/skills/                 # Official native Laravel skills
├── .github/
│   ├── workflows/
│   │   ├── ci.yml
│   │   └── release.yml             # Enable only when approved
│   ├── ISSUE_TEMPLATE/
│   └── pull_request_template.md
├── src/
│   ├── app.rs
│   ├── routes/
│   ├── http/handlers/
│   ├── models/
│   ├── actions/
│   ├── config/
│   └── testing.rs
├── database/migrations/
├── resources/                     # Native Inertia and view layout
├── public/
├── storage/
├── tests/
├── scripts/
├── docs/
│   ├── product/PRD.md
│   ├── product/ui-ux.md
│   ├── architecture/system-design.md
│   ├── architecture/database-design.md
│   ├── architecture/sequence-diagrams.md
│   ├── architecture/deployment.md
│   └── adr/
├── AGENTS.md
├── Cargo.toml
├── Cargo.lock
├── rust-toolchain.toml
├── package.json
├── package-lock.json
├── Dockerfile
├── compose.yaml
└── compose.verify.yaml
```

Illustrative only: inspect the actual official skeleton and preserve its module, build.rs, views and frontend conventions. An approved `laravel new <name> --rust` scaffold may generate a key, install packages and compile. Review the exact CLI/provenance and side effects before executing in an isolated workspace. Do not blindly run a downloaded installer or change global tools.

## Illustrative architecture and sequence

```mermaid
flowchart LR
    U[Browser] --> H[HTTPS / Ingress]
    H --> A[Laravel Rust application]
    A --> P[Inertia React pages]
    A --> V[Validation and authorization policies]
    V --> M[Native models / domain actions]
    M --> D[(PostgreSQL)]
    M -. optional .-> Q[Queue or workflow]
    X[External API clients, if required] -. approved API .-> H
```

```mermaid
sequenceDiagram
    actor User
    participant UI as Inertia page
    participant App as Laravel handler
    participant Policy as Auth and policy
    participant DB as PostgreSQL
    User->>UI: Submit approved feature form
    UI->>App: Request with session and form data
    App->>Policy: Authenticate and authorize
    alt Access denied
        Policy-->>App: Reject
        App-->>UI: Safe denial
    else Access permitted
        Policy-->>App: Allow
        App->>App: Validate input
        alt Invalid input
            App-->>UI: Validation errors
        else Valid input
            App->>DB: Transactional write
            DB-->>App: Result
            App-->>UI: Inertia response or redirect
        end
    end
```

The ERD must be derived from the approved product domain; do not invent an inventory or notes data model as a requirement. Start implementation with a small real vertical slice covering persistence, validation, authorization, frontend success/error states and meaningful tests. Avoid sample-only production endpoints.

## Existing PHP project is not a fresh project

Do not run this greenfield sequence over an existing project. Existing Rust adoption preserves the application and does not re-scaffold; ordinary PHP adoption stays in PHP. Only an explicitly requested and approved read-only assessment may evaluate a PHP→Rust path. Use the [migration prompt](../prompts/migrate-php-laravel-to-rust.md), then keep assessment, design, implementation, data movement, cutover and retirement as separate approvals. Create a separately scoped target Rust skeleton only after implementation approval. For existing PHP database isolation, follow the [per-engine identity and isolation contract](../skills/laravel-rust-stack/references/migration-database-isolation.md).
