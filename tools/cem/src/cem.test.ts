import { describe, expect, it } from 'vitest';
import type { CemPackage } from './index.js';
import { mergeManifests, resolveAttributeValues } from './index.js';

describe('@equinor/fusion-components-cem', () => {
  it('resolves inline literal unions and named type alias unions', () => {
    const unions = new Map<string, string[]>([
      ['FusionSize', ['sm', 'md', 'lg']],
      ['FusionTone', ['info', 'success']],
    ]);

    expect(resolveAttributeValues("'primary' | 'secondary' | undefined", unions)).toEqual([
      'primary',
      'secondary',
    ]);
    expect(resolveAttributeValues('FusionSize | undefined', unions)).toEqual(['sm', 'md', 'lg']);
    expect(resolveAttributeValues("FusionTone | 'danger'", unions)).toEqual([
      'info',
      'success',
      'danger',
    ]);
    expect(resolveAttributeValues('string | undefined', unions)).toBeUndefined();
  });

  it('merges multiple package manifests with package-qualified paths and schema v2.1.0', () => {
    const webManifest: CemPackage = {
      schemaVersion: '2.1.0',
      modules: [
        {
          kind: 'javascript-module',
          path: 'dist/lib/button/fusion-button.js',
          declarations: [
            { kind: 'class', name: 'FusionButton', customElement: true, tagName: 'fwc-button' },
          ],
          exports: [
            {
              kind: 'custom-element-definition',
              name: 'fwc-button',
              declaration: { name: 'FusionButton', module: 'dist/lib/button/fusion-button.js' },
            },
          ],
        },
      ],
    };

    const fwManifest: CemPackage = {
      schemaVersion: '2.1.0',
      modules: [
        {
          kind: 'javascript-module',
          path: 'dist/framework/fwc-framework.js',
          declarations: [
            {
              kind: 'class',
              name: 'FwcFrameworkElement',
              customElement: true,
              tagName: 'fwc-framework',
            },
          ],
          exports: [
            {
              kind: 'custom-element-definition',
              name: 'fwc-framework',
              declaration: {
                name: 'FwcFrameworkElement',
                module: 'dist/framework/fwc-framework.js',
              },
            },
          ],
        },
      ],
    };

    const merged = mergeManifests([
      { packageName: '@equinor/fusion-components-web', manifest: webManifest },
      { packageName: '@equinor/fusion-components-web-framework', manifest: fwManifest },
    ]);

    expect(merged.schemaVersion).toBe('2.1.0');
    expect(merged.modules.map((m) => m.path)).toEqual([
      '@equinor/fusion-components-web-framework/dist/framework/fwc-framework.js',
      '@equinor/fusion-components-web/dist/lib/button/fusion-button.js',
    ]);
    expect(merged.modules[0]?.exports?.[0]?.declaration).toEqual({
      name: 'FwcFrameworkElement',
      module: '@equinor/fusion-components-web-framework/dist/framework/fwc-framework.js',
      package: '@equinor/fusion-components-web-framework',
    });
  });
});
