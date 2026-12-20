# Troubleshooting

**TypeScript errors about missing types:**

- Run `pnpm build` first to generate `.d.ts` files
- Check that dependencies are listed in package.json
- Verify workspace links: `pnpm install`

**Tests not found:**

- Tests must match `packages/**/*.{test,spec}.ts` pattern
- Run from root: `pnpm test` (NOT from package directory with turbo)

**`ENOEXEC` or "Failed to switch pnpm to v12":**

- A Volta-managed pnpm 10 can't switch itself to pnpm 12 (pnpm 12 is a native binary placed by an install script). Run `volta install pnpm@12.15.0`, or install pnpm with npm: `npm install -g pnpm@12.15.0`.

**`ERR_PNPM_UNSUPPORTED_ENGINE`:**

- The root `engines.pnpm` (`>=12`) refuses a pnpm older than 12 that doesn't switch itself, such as pnpm 9. Install pnpm 12 with `npm install -g pnpm@12.15.0`.
- If the message names Node.js instead, the system Node is older than 26 (`engines.node`) and pnpm ran on it. Use Node 26 or newer, or a pnpm that switches itself to 12.

**`EBADDEVENGINES` from `npm` or `npx`:**

- npm refuses to run in this repository unless Node.js matches `devEngines.runtime` exactly. Run tools through pnpm
  (`pnpm exec`, `pnpm dlx`), which uses the pinned Node.js.

**A package builds but `dist/` is empty or stale:**

- The build script deletes `dist` and runs `tsc` without `composite`. Don't re-add `composite` or `incremental`: with them, `tsc` can skip writing output after `dist` is deleted.

**`ERR_PNPM_IGNORED_BUILDS`:**

- A new dependency has an install script. Decide in `allowBuilds` (`pnpm-workspace.yaml`): `false` unless the package truly needs its script, and a person approves `true`.

**Build failures:**

- Check dependency order (dependencies build first)
- Clear cache: `pnpm clean` then `pnpm build`
- Remove node_modules: `pnpm clean && pnpm install`

**`ERR_PNPM_NO_MATURE_MATCHING_VERSION`:**

- A version you asked for, or one a dependency needs, was published less than 3 days ago.
- Choose an older version, or wait until it ages. Never add a `minimumReleaseAgeExclude` entry on your own:
  exceptions are for urgent security fixes, approved by a person (README "Dependency Updates").
- If the young version is already in the lockfile, re-resolve it (below).

**A dependency won't re-resolve:**

- To deliberately re-resolve everything, delete `node_modules` (root and packages) as well as the lockfile.
  Otherwise pnpm rebuilds from its hidden copy in `node_modules/.pnpm` and nothing is re-resolved.

**CI failures on typecheck:**

- Ensure build step runs before typecheck in workflow
- Local: `pnpm build && pnpm typecheck`
