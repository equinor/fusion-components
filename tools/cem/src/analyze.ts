import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { create, ts } from '@custom-elements-manifest/analyzer';
import { litPlugin } from '@custom-elements-manifest/analyzer/src/features/framework-plugins/lit/lit.js';
import type {
  CustomElementDeclaration,
  Declaration,
  Package,
} from 'custom-elements-manifest/schema';
import { createFusionPluginState, fusionElementsPlugin } from './plugin.js';
import { generateVsCodeCustomData, type VsCodeHtmlCustomData } from './vscode-custom-data.js';

export interface PackageManifestResult {
  packageName: string;
  manifest: Package;
  vscodeData: VsCodeHtmlCustomData;
  elementCount: number;
}

const EXCLUDED_SUFFIXES = ['.test.ts', '.spec.ts', '.d.ts', '.mock.ts'];
const EXCLUDED_FILENAMES = new Set(['mock.ts']);

function collectSourceFiles(srcDir: string): string[] {
  const results: string[] = [];

  const walk = (dir: string): void => {
    const entries = readdirSync(dir).sort();
    for (const entry of entries) {
      const fullPath = join(dir, entry);
      const stat = statSync(fullPath);
      if (stat.isDirectory()) {
        walk(fullPath);
        continue;
      }
      if (!entry.endsWith('.ts')) {
        continue;
      }
      if (EXCLUDED_FILENAMES.has(entry) || EXCLUDED_SUFFIXES.some((s) => entry.endsWith(s))) {
        continue;
      }
      results.push(fullPath);
    }
  };

  walk(srcDir);
  return results;
}

function readPackageName(packageDir: string): string {
  const pkgJsonPath = resolve(packageDir, 'package.json');
  const parsed = JSON.parse(readFileSync(pkgJsonPath, 'utf8')) as { name?: string };
  return parsed.name ?? packageDir;
}

function countCustomElements(manifest: Package): number {
  let count = 0;
  for (const mod of manifest.modules) {
    for (const decl of (mod.declarations ?? []) as Declaration[]) {
      if (
        decl.kind === 'class' &&
        (decl as CustomElementDeclaration).customElement === true &&
        (decl as CustomElementDeclaration).tagName
      ) {
        count++;
      }
    }
  }
  return count;
}

/**
 * Analyzes a Fusion Lit package directory and builds both its Custom Elements
 * Manifest (v2.1.0) and VS Code HTML Custom Data (v1.1) in memory.
 */
export function analyzePackage(packageDir: string): PackageManifestResult {
  const absPackageDir = resolve(packageDir);
  const srcDir = resolve(absPackageDir, 'src');
  const packageName = readPackageName(absPackageDir);

  const filePaths = collectSourceFiles(srcDir);
  const modules = filePaths.map((filePath) => {
    const relPath = relative(absPackageDir, filePath).replaceAll('\\', '/');
    const sourceText = readFileSync(filePath, 'utf8');
    return ts.createSourceFile(relPath, sourceText, ts.ScriptTarget.ESNext, true);
  });

  const pluginState = createFusionPluginState();
  const manifest = create({
    modules,
    plugins: [...litPlugin(), fusionElementsPlugin(pluginState)],
    context: { dev: false },
  });

  const vscodeData = generateVsCodeCustomData(manifest, pluginState.resolvedUnions);
  const elementCount = countCustomElements(manifest);

  return {
    packageName,
    manifest,
    vscodeData,
    elementCount,
  };
}

/**
 * Analyzes a package and writes `dist/custom-elements.json` and
 * `dist/vscode.html-custom-data.json`.
 */
export function generatePackageManifests(packageDir: string): PackageManifestResult {
  const result = analyzePackage(packageDir);
  const distDir = resolve(packageDir, 'dist');
  mkdirSync(distDir, { recursive: true });

  writeFileSync(
    resolve(distDir, 'custom-elements.json'),
    `${JSON.stringify(result.manifest, null, 2)}\n`,
    'utf8',
  );
  writeFileSync(
    resolve(distDir, 'vscode.html-custom-data.json'),
    `${JSON.stringify(result.vscodeData, null, 2)}\n`,
    'utf8',
  );

  return result;
}
