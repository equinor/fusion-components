#!/usr/bin/env node
import { resolve } from 'node:path';
import { generatePackageManifests } from './analyze.js';

function parseTargetDir(argv: readonly string[]): string {
  const dirFlagIndex = argv.indexOf('--dir');
  if (dirFlagIndex !== -1) {
    const next = argv[dirFlagIndex + 1];
    if (!next) {
      throw new Error('Missing value for --dir');
    }
    return resolve(next);
  }
  return process.cwd();
}

const targetDir = parseTargetDir(process.argv.slice(2));
const result = generatePackageManifests(targetDir);
console.log(
  `[fusion-cem] ${result.packageName}: emitted custom-elements.json + vscode.html-custom-data.json (${result.elementCount} elements)`,
);
