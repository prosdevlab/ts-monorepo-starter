// @types/node follows the Node major the code runs on: the pinned runtime at the root (the tooling),
// the engines.node floor in each package (its users' oldest Node). Types for a newer Node let code
// typecheck against APIs that Node doesn't have. Dependabot doesn't update @types/node: raise it by
// hand together with the Node version, and this test says when they drift.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

type Manifest = {
  devDependencies?: Record<string, string>;
  engines?: { node?: string };
  devEngines?: { runtime?: { version?: string } };
};

const read = (dir: string): Manifest => JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
/** The first number in a version or a range: `26.12.1` → 26, `>=24` → 24. */
const major = (version: string | undefined) => Number(version?.match(/\d+/)?.[0]);

describe('@types/node', () => {
  it('matches the pinned Node major at the root', () => {
    const root = read('.');
    expect(major(root.devDependencies?.['@types/node'])).toBe(
      major(root.devEngines?.runtime?.version)
    );
  });

  // Only packages that declare @types/node: a browser package needs none.
  const packages = (existsSync('packages') ? readdirSync('packages') : [])
    .filter((name) => existsSync(join('packages', name, 'package.json')))
    .map((name) => ({ name, manifest: read(join('packages', name)) }))
    .filter(({ manifest }) => manifest.devDependencies?.['@types/node'] !== undefined);

  if (packages.length > 0) {
    it.each(packages)('matches the engines.node floor major in packages/$name', ({ manifest }) => {
      expect(major(manifest.devDependencies?.['@types/node'])).toBe(major(manifest.engines?.node));
    });
  }
});
