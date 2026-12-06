import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import {
  type CemPackage,
  mergeManifests,
  type PackageManifestInput,
} from '@equinor/fusion-components-cem';
import type { APIRoute } from 'astro';

const require = createRequire(import.meta.url);

const LIT_PACKAGES = [
  '@equinor/fusion-components-web',
  '@equinor/fusion-components-web-a2ui',
  '@equinor/fusion-components-web-markdown',
  '@equinor/fusion-components-web-framework',
] as const;

export const GET: APIRoute = () => {
  const inputs: PackageManifestInput[] = LIT_PACKAGES.map((packageName) => {
    const manifestPath = require.resolve(`${packageName}/custom-elements.json`);
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as CemPackage;
    return { packageName, manifest };
  });

  const merged = mergeManifests(inputs);

  return new Response(`${JSON.stringify(merged, null, 2)}\n`, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
