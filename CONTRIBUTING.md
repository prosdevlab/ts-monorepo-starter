# Contributing to TypeScript Monorepo Starter

Thank you for considering contributing to our TypeScript monorepo! This document outlines the process for contributing and the standards we follow.

## Development Process

1. **Fork and clone** the repository
2. **Install dependencies**: `pnpm install`
3. **Create a branch**: `git checkout -b feature/my-feature`
4. **Make your changes**
5. **Test your changes**: `pnpm test`
6. **Ensure code quality**: `pnpm lint && pnpm typecheck`

## Commit Message Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages. This is enforced using commitlint.

Format: `type(scope): subject`

Types:
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation changes
- `style`: Changes that don't affect code meaning (formatting, etc.)
- `refactor`: Code changes that neither fix bugs nor add features
- `perf`: Performance improvements
- `test`: Adding or fixing tests
- `chore`: Changes to build process or auxiliary tools

Example:
```
feat(api): add new API method for authentication
```

## Pull Request Process

1. Update the README.md if needed with details of changes to the interface.
2. Add a changeset to document your changes: `pnpm changeset`
3. Create a pull request to the `main` branch.
4. The PR will be reviewed and merged if it meets our standards.

## Adding New Packages

1. Create a new directory in the `packages` folder.
2. Create a `package.json`, `tsconfig.json`, and source files.
3. Add the package to relevant workspace configurations.
4. Update path mappings in the root `tsconfig.json`.

## Testing

- Write tests for all new features and bug fixes.
- Run existing tests to ensure your changes don't break existing functionality.
- Aim for good test coverage.

## Code Style

We use Biome for linting and formatting:

- Run `pnpm lint` to check code quality.
- Run `pnpm format` to format the code.

All code must pass linting and typechecking before being merged.

## Versioning

We use [Changesets](https://github.com/changesets/changesets) to manage versions and generate changelogs.

After making changes:
1. Run `pnpm changeset`
2. Follow the prompts to describe your changes
3. Commit the generated changeset file

## Questions?

If you have any questions, please open an issue or discussion in the repository.

<!-- example:template-only -->
## Example Markers

The template's examples (`lib`, `cli`, `web`) are removable: every line that belongs to one sits between that example's
markers, and lines only this repository needs sit between `template-only` markers. Each marker is alone on its line:

- Markdown: `<!-- example:NAME -->` and `<!-- /example:NAME -->`
- YAML, `.gitignore` and `.husky` hooks: `# example:NAME` and `# /example:NAME`
- TypeScript, JavaScript, `tsconfig*.json` and `turbo.json`: `// example:NAME` and `// /example:NAME`

A line belongs to at most one example, so name one example per line. Never put markers inside fenced code blocks (split the
block instead) or in `package.json`, which is strict JSON. In `tsconfig*.json` and `turbo.json`, never make a marked
block the last property of its object: put its comma inside the block, so removing it leaves no trailing comma.
Run `node scripts/check-examples.mjs` to verify; CI runs it too.

## Versioning the Template

Versions apply to the template repository as a whole, not to its packages. A template is copied once; each project
then lives on its own and nothing upgrades in place. So template versions mark milestones, not compatibility. Git tags
use the format `vMAJOR.MINOR.PATCH` (e.g., `v1.0.0`, `v1.1.0`):

- **MAJOR**: a new generation of the template, with a different shape
  - Example: changing the package manager, the build system, or the repository layout
- **MINOR**: a release of meaningful changes, including major tool upgrades and workflow changes
  - Example: new example packages, new CI checks, TypeScript or Node major upgrades, a redesigned release workflow
- **PATCH**: fixes and documentation
  - Example: correcting CI configuration, updating the README

Every release's notes include **Changes for existing projects**: what a project created from the previous version
would change to match. Read that section before porting changes into a project; it is where breaking changes are
called out.

Pre-release tags mark experimental work: `v2.0.0-alpha.1` (early, unstable), `v2.0.0-beta.1` (feature complete,
testing), `v2.0.0-rc.1` (release candidate).

The example packages stay at `0.1.0`: nothing publishes until `NPM_PUBLISH` is set, and projects rename and version
them once they start developing, following [Semantic Versioning](https://semver.org/).

## Customizing a Copy by Hand

create-ts-monorepo-starter does the first two steps. A copy made by hand needs all of them:

1. Rename the root package, and the `@monorepo/*` scope in every `package.json` and import
2. Update the LICENSE file with your information
3. Customize README.md for your project. Turn on private vulnerability reporting (Settings → Advanced Security), and
   set the reply time in `SECURITY.md`
4. Decide which packages should be public and which private
5. To publish, set up npm trusted publishing (README "Setting Up npm Publishing"); never add an npm token secret
<!-- /example:template-only -->
