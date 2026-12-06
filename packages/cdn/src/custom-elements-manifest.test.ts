import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { TAG_MODULE_MAP } from './autoloader.js';

interface CemMember {
  kind: string;
  name: string;
  privacy?: string;
}

interface CemDeclaration {
  kind: string;
  name: string;
  tagName?: string;
  customElement?: boolean;
  description?: string;
  attributes?: Array<{ name: string; type?: { text?: string } }>;
  members?: CemMember[];
  events?: Array<{ name: string }>;
  slots?: Array<{ name: string }>;
  cssParts?: Array<{ name: string }>;
}

interface CemExport {
  kind: string;
  name: string;
  declaration?: { name?: string; module?: string };
}

interface CemManifest {
  schemaVersion: string;
  modules: Array<{
    kind: string;
    path: string;
    declarations?: CemDeclaration[];
    exports?: CemExport[];
  }>;
}

interface VsCodeCustomData {
  version: number;
  tags: Array<{
    name: string;
    description?: string;
    attributes: Array<{
      name: string;
      description?: string;
      valueSet?: string;
      values?: Array<{ name: string }>;
    }>;
  }>;
}

const pkgRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packagesDir = resolve(pkgRoot, '..');

const LIT_PACKAGE_DIRS = ['web', 'a2ui', 'markdown', 'framework'] as const;

function loadManifests() {
  const cemElements = new Map<string, CemDeclaration>();
  const cemExports = new Set<string>();
  const vscodeTags = new Map<string, VsCodeCustomData['tags'][number]>();
  const perPackage: Array<{
    dir: string;
    pkgJson: { customElements?: string; exports?: Record<string, unknown> };
    cem: CemManifest;
    vscode: VsCodeCustomData;
  }> = [];

  for (const dir of LIT_PACKAGE_DIRS) {
    const dirPath = resolve(packagesDir, dir);
    const cemPath = resolve(dirPath, 'dist/custom-elements.json');
    const vscodePath = resolve(dirPath, 'dist/vscode.html-custom-data.json');
    const pkgJsonPath = resolve(dirPath, 'package.json');

    expect(existsSync(cemPath), `Missing ${cemPath}`).toBe(true);
    expect(existsSync(vscodePath), `Missing ${vscodePath}`).toBe(true);

    const pkgJson = JSON.parse(readFileSync(pkgJsonPath, 'utf8')) as {
      customElements?: string;
      exports?: Record<string, unknown>;
    };
    const cem = JSON.parse(readFileSync(cemPath, 'utf8')) as CemManifest;
    const vscode = JSON.parse(readFileSync(vscodePath, 'utf8')) as VsCodeCustomData;

    perPackage.push({ dir, pkgJson, cem, vscode });

    for (const mod of cem.modules) {
      for (const decl of mod.declarations ?? []) {
        if (decl.customElement && decl.tagName) {
          cemElements.set(decl.tagName, decl);
        }
      }
      for (const exp of mod.exports ?? []) {
        if (exp.kind === 'custom-element-definition') {
          cemExports.add(exp.name);
        }
      }
    }

    for (const tag of vscode.tags) {
      vscodeTags.set(tag.name, tag);
    }
  }

  return { perPackage, cemElements, cemExports, vscodeTags };
}

describe('Custom Elements Manifest & VS Code HTML Custom Data', () => {
  it('emits valid CEM v2.1.0, VS Code v1.1 custom data, and package.json metadata for all 4 Lit packages', () => {
    const { perPackage } = loadManifests();

    for (const { dir, pkgJson, cem, vscode } of perPackage) {
      expect(pkgJson.customElements, `${dir} package.json customElements`).toBe(
        './dist/custom-elements.json',
      );
      expect(pkgJson.exports?.['./custom-elements.json']).toBe('./dist/custom-elements.json');
      expect(pkgJson.exports?.['./vscode.html-custom-data.json']).toBe(
        './dist/vscode.html-custom-data.json',
      );

      expect(cem.schemaVersion, `${dir} schemaVersion`).toBe('2.1.0');
      expect(cem.modules.length, `${dir} modules`).toBeGreaterThan(0);
      for (const mod of cem.modules) {
        expect(mod.path.startsWith('dist/'), `${dir}: ${mod.path} should reference dist/`).toBe(
          true,
        );
        expect(mod.path.endsWith('.js'), `${dir}: ${mod.path} should end with .js`).toBe(true);
      }

      expect(vscode.version, `${dir} vscode version`).toBe(1.1);
      expect(vscode.tags.length, `${dir} vscode tags`).toBeGreaterThan(0);
    }
  });

  it('covers 100% of TAG_MODULE_MAP elements with accurate tag names, descriptions, and API metadata', () => {
    const { cemElements, cemExports, vscodeTags } = loadManifests();
    const expectedTags = Object.keys(TAG_MODULE_MAP).sort();
    expect(expectedTags.length).toBeGreaterThanOrEqual(80);

    for (const tagName of expectedTags) {
      const decl = cemElements.get(tagName);
      expect(decl, `Missing CEM declaration for <${tagName}>`).toBeDefined();
      expect(decl?.customElement).toBe(true);
      expect(decl?.tagName).toBe(tagName);
      expect(decl?.description?.trim().length, `Empty description on <${tagName}>`).toBeGreaterThan(
        0,
      );
      expect(
        cemExports.has(tagName),
        `Missing custom-element-definition export for <${tagName}>`,
      ).toBe(true);

      const publicFieldCount =
        decl?.members?.filter((m) => m.kind === 'field' && m.privacy !== 'private').length ?? 0;
      const surfaceCount =
        (decl?.attributes?.length ?? 0) +
        publicFieldCount +
        (decl?.slots?.length ?? 0) +
        (decl?.events?.length ?? 0);
      expect(
        surfaceCount,
        `<${tagName}> should expose attributes, properties, slots, or events`,
      ).toBeGreaterThan(0);

      const vscTag = vscodeTags.get(tagName);
      expect(vscTag, `Missing VS Code custom data tag for <${tagName}>`).toBeDefined();
      expect(
        vscTag?.description?.trim().length,
        `Empty VS Code description on <${tagName}>`,
      ).toBeGreaterThan(0);
    }

    // Verify zero unresolved constant identifier names leaked as tag names.
    for (const tagName of cemElements.keys()) {
      expect(tagName).toMatch(/^fwc-[a-z0-9-]+$/);
    }
  });

  it('extracts union values, events, slots, and CSS parts across web, markdown, a2ui, and framework', () => {
    const { cemElements, vscodeTags } = loadManifests();

    // web: fwc-button
    const buttonCem = cemElements.get('fwc-button');
    expect(buttonCem?.events?.map((e) => e.name)).toContain('fusion-click');
    expect(buttonCem?.cssParts?.map((p) => p.name)).toContain('button');
    expect(buttonCem?.slots?.map((s) => s.name)).toContain('');

    const buttonVsc = vscodeTags.get('fwc-button');
    const variantAttr = buttonVsc?.attributes.find((a) => a.name === 'variant');
    expect(variantAttr?.values?.map((v) => v.name)).toEqual([
      'contained',
      'outlined',
      'ghost',
      'primary',
      'secondary',
      'danger',
    ]);

    // markdown: fwc-markdown-viewer & fwc-markdown-editor
    const viewerCem = cemElements.get('fwc-markdown-viewer');
    expect(viewerCem?.cssParts?.map((p) => p.name)).toContain('content');
    expect(viewerCem?.slots?.map((s) => s.name)).toContain('');

    const editorVsc = vscodeTags.get('fwc-markdown-editor');
    const menuSizeAttr = editorVsc?.attributes.find((a) => a.name === 'menu-size');
    expect(menuSizeAttr?.values?.map((v) => v.name)).toEqual(['small', 'medium', 'large']);

    // a2ui: fwc-a2ui-surface
    const surfaceCem = cemElements.get('fwc-a2ui-surface');
    expect(surfaceCem?.events?.map((e) => e.name)).toEqual([
      'fusion-a2ui-action',
      'fusion-a2ui-data-change',
      'fusion-a2ui-error',
    ]);
    expect(surfaceCem?.cssParts?.map((p) => p.name)).toEqual(['error', 'surface']);

    // framework: fwc-framework
    const frameworkVsc = vscodeTags.get('fwc-framework');
    const authModeAttr = frameworkVsc?.attributes.find((a) => a.name === 'auth-mode');
    expect(authModeAttr?.values?.map((v) => v.name)).toEqual([
      'inherit',
      'msal',
      'popup',
      'token-provider',
      'mock',
    ]);
  });
});
