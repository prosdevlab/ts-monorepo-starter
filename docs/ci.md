# CI and Releases

Two workflows: `ci.yml` checks every push and pull request, and calls `release.yml` on pushes to `main`. README
"Release Process" covers turning on previews and npm publishing.

## CI (`.github/workflows/ci.yml`)

- Triggers: a push to `main`, or a pull request to `main`
- Node version: read from `package.json` (`devEngines.runtime`)
- `build` job: Install → Audit → Lint → Changesets → Unused code → Build → Typecheck → Test → Package checks. Build runs
  before typecheck, which needs the built type definitions
<!-- example:web -->
- Web steps, at the end of `build`: Size budget and Browser tests
<!-- /example:web -->
<!-- example:template-only -->
- Template-only step: `node scripts/check-examples.mjs` after Changesets keeps every example's lines between markers
<!-- /example:template-only -->
- `compat` job: build, then the unit tests on Node 24 and 26 × Linux, macOS, Windows. It calls Vitest with `node`
  directly, because pnpm would run it on the pinned Node
- `workflows` job: zizmor (version pinned in `ZIZMOR_VERSION`, raised by hand) audits every workflow and fails on any
  finding. Suppress one only with an inline `# zizmor: ignore[rule]` and a comment saying why it doesn't apply
- `preview` job: publishes every package as an installable preview (pkg.pr.new) for pushes to `main` and same-repo
  pull requests, and comments the install commands on the pull request. Runs only when the repository variable
  `PKG_PR_NEW` is `true`, never for fork pull requests, and uses no token: the pkg.pr.new GitHub App authenticates the run
- `release` job: on pushes to `main`, after `build`, `compat` and `workflows` pass, calls `release.yml`
- Least-privilege `permissions`; every action pinned to a commit SHA, with the version in a comment
- A new push to a pull request cancels that pull request's older run; runs on `main` always finish, because they release

## Releases (`.github/workflows/release.yml`)

- Triggers: called by CI's `release` job (`workflow_call`), or a manual run on `main`. Never `workflow_run`: it also
  fires for fork pull requests from a branch named `main`, running their code with write access
- Four jobs: `select-mode` → `version` (opens the version PR) or `pack` → `publish`
- Publishes with npm trusted publishing (OIDC): no npm token exists, and only the `publish` job has `id-token: write`
- Never publishes by default: `pack` and `publish` run only when the repository variable `NPM_PUBLISH` is `true`
