# Contributing

1. Start from an existing issue or propose one with the bug, feature, or engineering-task form. State the affected mode, scope and acceptance criteria. Get approval before opening a public issue. Keep reports sanitized; see [SECURITY.md](SECURITY.md).
2. Work on a short-lived branch from the agreed base. Avoid unrelated changes. Edit the standalone skill source, not its future generated Kit copy. Update [Unreleased](CHANGELOG.md#unreleased) for user-facing changes.
3. Run the static checks below. Review the changed instructions for mode boundaries, preservation of the current database engine, distinct migration approvals and claims that exceed the evidence. A passing check does not replace this review.
4. Prepare a focused draft PR linking the issue when applicable. Record what actually ran and what did not, using the four evidence classes in the [PR template](.github/pull_request_template.md). Get separate approval to publish; seek independent review when available. Merge, settings and releases require their own approvals.

## Labels

Use the Kit's convention: `type:feature`, `type:bug`, or `type:task` for the contribution type; keep `priority:p0..p3` and `risk:low/medium/high` separate from it; add optional `area:*` labels where applicable. Triaging by mode is also proposed: `mode:greenfield`, `mode:rust-adoption`, or `mode:php-migration`, plus `validation`, `marketplace`, or `experimental` where applicable.

These labels are proposed, not configured remotely yet; only GitHub's default `bug`, `enhancement`, and `documentation` labels exist today. Until an authorized remote action creates the proposed labels, maintainers apply existing ones by hand as a temporary mapping: `type:bug`→`bug`, `type:feature`→`enhancement`, documentation work under `type:task`→`documentation`. Issue forms reference the proposed labels, and automatic application is not claimed until they exist. Creating, renaming, or deleting remote labels is a separate approval. Do not conflate priority or risk with mode, or track status in both Projects and labels.

## Static verification

Use Node 22, preferably the exact version pinned in the [workflow](.github/workflows/docs-package.yml). From the repository root:

```bash
npm ci --ignore-scripts
npm run check:docs
```

The `docs-package` job uses the same checks. This is Markdown/package validation, not application CI: no framework scaffolding, Cargo, databases, live ZCode invocation, or deploy. Mermaid syntax checking is not rendering. Automated credential checks are limited; inspect changed content and examples for private data before sharing. See [validation and evidence](design/05-testing-and-ci-cd.md#standalone-docs-package-validation).

No license decision is implied by this workflow. Confirm ownership and redistribution rights before adding a license or redistributing the skill.
