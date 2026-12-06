import type {
  Attribute,
  CustomElementDeclaration,
  Declaration,
  Package,
} from 'custom-elements-manifest/schema';

export interface VsCodeHtmlValue {
  name: string;
  description?: string;
}

export interface VsCodeHtmlAttribute {
  name: string;
  description?: string;
  valueSet?: string;
  values?: VsCodeHtmlValue[];
}

export interface VsCodeHtmlReference {
  name: string;
  url: string;
}

export interface VsCodeHtmlTag {
  name: string;
  description?: string;
  attributes: VsCodeHtmlAttribute[];
  references?: VsCodeHtmlReference[];
}

export interface VsCodeHtmlCustomData {
  version: 1.1;
  tags: VsCodeHtmlTag[];
}

function isCustomElementDeclaration(decl: Declaration): decl is CustomElementDeclaration {
  return (
    decl.kind === 'class' &&
    'customElement' in decl &&
    decl.customElement === true &&
    typeof decl.tagName === 'string' &&
    decl.tagName.length > 0
  );
}

/**
 * Extracts discrete string literal union values from a CEM type string,
 * resolving both inline literal unions (`'sm' | 'md' | 'lg'`) and named
 * type aliases collected during package analysis.
 */
export function resolveAttributeValues(
  typeText: string | undefined,
  resolvedUnions: ReadonlyMap<string, readonly string[]>,
): string[] | undefined {
  if (!typeText) {
    return undefined;
  }

  const parts = typeText
    .split('|')
    .map((part) => part.trim())
    .filter((part) => part.length > 0 && part !== 'undefined' && part !== 'null');

  if (parts.length === 0) {
    return undefined;
  }

  const values = new Set<string>();
  for (const part of parts) {
    const literalMatch = /^['"]([^'"]+)['"]$/.exec(part);
    if (literalMatch?.[1] !== undefined) {
      values.add(literalMatch[1]);
      continue;
    }
    const aliasValues = resolvedUnions.get(part);
    if (aliasValues) {
      for (const value of aliasValues) {
        values.add(value);
      }
    }
  }

  return values.size > 0 ? [...values] : undefined;
}

function isBooleanType(typeText: string | undefined): boolean {
  if (!typeText) {
    return false;
  }
  const normalized = typeText
    .split('|')
    .map((part) => part.trim())
    .filter((part) => part !== 'undefined' && part !== 'null');
  return normalized.length === 1 && normalized[0] === 'boolean';
}

function formatAttributeDescription(attr: Attribute): string | undefined {
  const segments: string[] = [];
  if (attr.description?.trim()) {
    segments.push(attr.description.trim());
  }
  if (attr.type?.text) {
    segments.push(`Type: \`${attr.type.text}\``);
  }
  if (attr.default !== undefined && attr.default !== '') {
    segments.push(`Default: \`${attr.default}\``);
  }
  return segments.length > 0 ? segments.join('\n\n') : undefined;
}

function formatTagDescription(decl: CustomElementDeclaration): string | undefined {
  const sections: string[] = [];
  if (decl.description?.trim()) {
    sections.push(decl.description.trim());
  }
  if (decl.events && decl.events.length > 0) {
    const names = decl.events.map((event) => `\`${event.name}\``).join(', ');
    sections.push(`Events: ${names}`);
  }
  if (decl.slots && decl.slots.length > 0) {
    const names = decl.slots
      .map((slot) => (slot.name === '' ? '(default)' : `\`${slot.name}\``))
      .join(', ');
    sections.push(`Slots: ${names}`);
  }
  if (decl.cssParts && decl.cssParts.length > 0) {
    const names = decl.cssParts.map((part) => `\`${part.name}\``).join(', ');
    sections.push(`CSS Parts: ${names}`);
  }
  return sections.length > 0 ? sections.join('\n\n') : undefined;
}

/**
 * Generates VS Code HTML Custom Data (v1.1) from a Custom Elements Manifest.
 */
export function generateVsCodeCustomData(
  manifest: Package,
  resolvedUnions: ReadonlyMap<string, readonly string[]>,
  docsBaseUrl = 'https://equinor.github.io/fusion-components/',
): VsCodeHtmlCustomData {
  const tagsByName = new Map<string, VsCodeHtmlTag>();

  for (const mod of manifest.modules) {
    for (const decl of mod.declarations ?? []) {
      if (!isCustomElementDeclaration(decl) || !decl.tagName) {
        continue;
      }

      const attributes: VsCodeHtmlAttribute[] = (decl.attributes ?? [])
        .map((attr): VsCodeHtmlAttribute => {
          const entry: VsCodeHtmlAttribute = {
            name: attr.name,
          };
          const desc = formatAttributeDescription(attr);
          if (desc) {
            entry.description = desc;
          }
          const unionValues = resolveAttributeValues(attr.type?.text, resolvedUnions);
          if (unionValues) {
            entry.values = unionValues.map((name) => ({ name }));
          } else if (isBooleanType(attr.type?.text)) {
            entry.valueSet = 'v';
          }
          return entry;
        })
        .sort((a, b) => a.name.localeCompare(b.name));

      const tag: VsCodeHtmlTag = {
        name: decl.tagName,
        attributes,
        references: [
          {
            name: 'Fusion Components Documentation',
            url: docsBaseUrl,
          },
        ],
      };

      const description = formatTagDescription(decl);
      if (description) {
        tag.description = description;
      }

      tagsByName.set(decl.tagName, tag);
    }
  }

  return {
    version: 1.1,
    tags: [...tagsByName.values()].sort((a, b) => a.name.localeCompare(b.name)),
  };
}
