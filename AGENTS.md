# AGENTS.md

<!-- example:template-only -->
This is the template repository: projects are created from it, by hand or with create-ts-monorepo-starter. What only
the template needs, its example markers and how it is versioned, is in `CONTRIBUTING.md`.

<!-- /example:template-only -->
A TypeScript monorepo: pnpm workspaces, Turborepo, `tsc`, Biome, Vitest and Changesets, with GitHub Actions for CI and
releases. `CLAUDE.md` imports this file. Before changing an area, read its section under "More Detail".

## Map

<!-- example:lib -->
- `packages/shared`: a library with a logger and a service; `packages/lib` depends on it
<!-- /example:lib -->
<!-- example:web -->
- `packages/web`: a browser library with ES module and script-tag builds, Playwright tests and a size budget
<!-- /example:web -->
<!-- example:cli -->
- `packages/cli`: a command-line package; its test runs the built command
<!-- /example:cli -->
- `.github/workflows/ci.yml` runs every check; on pushes to `main` it calls `release.yml`
- `pnpm-workspace.yaml`: the release-age and install-script rules. `turbo.json`: tasks. `vitest.config.ts`: unit tests

## Commands

Work is done when this sequence passes, in this order: it is what CI runs. Report any failure with its output; a
partial run is not done.

```bash
pnpm install --frozen-lockfile
pnpm audit --audit-level high
pnpm lint             # pnpm format fixes what it can
pnpm check:changesets
pnpm check:unused     # knip: unused files, exports and dependencies
pnpm build            # before typecheck, which needs the built .d.ts files
pnpm typecheck
pnpm test             # Vitest from the root, never turbo test
pnpm check:packages   # publint and attw on each package as it would publish
```

<!-- example:web -->
```bash
pnpm size
pnpm test:browser     # first time: pnpm --filter @monorepo/web exec playwright install chromium
```

<!-- /example:web -->
<!-- example:template-only -->
In this repository, also run `node scripts/check-examples.mjs` after lint.

<!-- /example:template-only -->
One package: `pnpm -F <name> build`; tests in watch mode: `pnpm test:watch`. After changing a workflow, also run
[actionlint](https://github.com/rhysd/actionlint) and `zizmor .github/workflows`: CI fails on any zizmor finding.

## Rules

- Pin exact versions (no `^` or `~`). pnpm refuses releases younger than 3 days. Never add a `minimumReleaseAgeExclude`
  entry: a person approves one, for an urgent security fix only.
- Read the `pnpm-lock.yaml` diff. Changing one dependency should not move unrelated versions.
- A new dependency with an install script goes in `allowBuilds` as `false`, unless a person approves `true`.
- Never commit secrets or add an npm token: releases use npm trusted publishing, and only when `NPM_PUBLISH` is `true`.
- Workflows keep least-privilege `permissions` and actions pinned to commit SHAs. Suppress a zizmor finding only inline,
  with the reason.
- `@types/node` follows the Node major: 26.x at the root, 24.x in packages. `scripts/types-node.test.ts` checks it.
- Never add `composite` or `incremental` to a tsconfig: `tsc` can then skip writing `dist` after the build deletes it.
- Unit tests sit next to their source (`src/*.test.ts`) and import it from source.
- Commits follow Conventional Commits. The pre-commit hook runs Biome with fixes, re-stages, then runs typecheck.
- A new package starts as a copy of the closest example and keeps what README "Adding a New Package" lists.

## Removing a Feature

- **npm publishing and the version PR**: delete `.github/workflows/release.yml`, the `release` job in `ci.yml` and
  the `release` script in `package.json`.
- **Preview packages**: delete the `preview` job in `ci.yml`, then `pnpm remove pkg-pr-new`.
- **The Node and OS test matrix**: delete the `compat` job in `ci.yml` and `compat` from the `release` job's `needs`.
- **An example package**: delete its folder, then what names it outside the folder:
<!-- example:lib -->
  - `packages/lib` and `packages/shared`: their `paths` in `tsconfig.json`, and in `vitest.config.ts` their aliases
    and the `fileURLToPath` import
<!-- /example:lib -->
<!-- example:web -->
  - `packages/web`: the steps from "Size budget" to "Browser tests" in `ci.yml`, the Playwright folders in
    `.gitignore`, and `passThroughEnv` in `turbo.json`
<!-- /example:web -->
<!-- example:cli -->
  - `packages/cli`: nothing else
<!-- /example:cli -->

Then run `pnpm install` and the sequence under "Commands", and update the README sections that describe the feature.

## More Detail

- README: "How It Fits Together", "Adding a New Package", "Release Process" (previews and npm publishing) and
  "Dependency Updates"
- `docs/ci.md`: what each CI and release job does, and why
- `docs/troubleshooting.md`: errors you may hit, and their fixes

<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": false` in the root `turbo.json` or `turbo.jsonc` to opt out; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->
