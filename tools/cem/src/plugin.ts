import type {
  Event as CemEvent,
  ClassDeclaration,
  CssPart,
  CustomElementDeclaration,
  Declaration,
  Export,
  JavaScriptModule,
  Package,
  Reference,
  Slot,
} from 'custom-elements-manifest/schema';
import type { CemPlugin, TsClassDeclaration, TsNode, TsRuntime } from './ts-ast.js';

export interface FusionPluginState {
  /** Constant identifier -> string literal tag value (e.g. FUSION_BUTTON_TAG -> fwc-button). */
  tagConstants: Map<string, string>;
  /** Pending customElements.define(tagExpr, className) or static tagName records. */
  pendingTagBindings: Array<{ className: string; tagRef: string; isLiteral: boolean }>;
  /** Raw string-union type alias definitions (literal values and referenced alias names). */
  rawUnions: Map<string, { literals: string[]; refs: string[] }>;
  /** Resolved string-union map populated during packageLinkPhase. */
  resolvedUnions: Map<string, string[]>;
  /** Discovered CSS part names per class from Lit `html` templates. */
  templateParts: Map<string, Set<string>>;
  /** Discovered slot names (`""` for default slot) per class from Lit `html` templates. */
  templateSlots: Map<string, Set<string>>;
  /** Discovered CustomEvent names per class from `new CustomEvent('...')`. */
  dispatchedEvents: Map<string, Set<string>>;
}

export function createFusionPluginState(): FusionPluginState {
  return {
    tagConstants: new Map(),
    pendingTagBindings: [],
    rawUnions: new Map(),
    resolvedUnions: new Map(),
    templateParts: new Map(),
    templateSlots: new Map(),
    dispatchedEvents: new Map(),
  };
}

function unwrapExpression(ts: TsRuntime, node: TsNode): TsNode {
  let current = node;
  while (ts.isAsExpression(current) || ts.isParenthesizedExpression(current)) {
    current = current.expression;
  }
  return current;
}

function readStringLiteral(ts: TsRuntime, node: TsNode): string | undefined {
  const unwrapped = unwrapExpression(ts, node);
  if (ts.isStringLiteral(unwrapped) || ts.isNoSubstitutionTemplateLiteral(unwrapped)) {
    return unwrapped.text;
  }
  return undefined;
}

function getOrCreateSet(map: Map<string, Set<string>>, key: string): Set<string> {
  let set = map.get(key);
  if (!set) {
    set = new Set<string>();
    map.set(key, set);
  }
  return set;
}

function findEnclosingClassName(ts: TsRuntime, node: TsNode): string | undefined {
  let current: TsNode | undefined = node.parent;
  while (current) {
    if (ts.isClassDeclaration(current) && current.name) {
      return current.name.text;
    }
    current = current.parent;
  }
  return undefined;
}

function extractTemplateText(ts: TsRuntime, templateNode: TsNode): string | undefined {
  if (ts.isNoSubstitutionTemplateLiteral(templateNode)) {
    return templateNode.text;
  }
  if (ts.isTemplateExpression(templateNode)) {
    return [
      templateNode.head.text,
      ...templateNode.templateSpans.map((span) => span.literal.text),
    ].join('__EXPR__');
  }
  return undefined;
}

function scanHtmlTemplateChunk(chunk: string, parts: Set<string>, slots: Set<string>): void {
  // Match static part="..." or part='...' attributes (ignore dynamic interpolations).
  for (const match of chunk.matchAll(/\bpart\s*=\s*["']([^"'${}]+)["']/g)) {
    const raw = match[1];
    if (!raw) {
      continue;
    }
    for (const partName of raw.trim().split(/\s+/)) {
      if (partName) {
        parts.add(partName);
      }
    }
  }

  // Match <slot ...> tags to discover default and named slots.
  for (const match of chunk.matchAll(/<slot\b([^>]*)>/g)) {
    const attrs = match[1] ?? '';
    const nameMatch = /\bname\s*=\s*["']([^"'${}]+)["']/.exec(attrs);
    if (nameMatch?.[1]) {
      slots.add(nameMatch[1]);
    } else if (!/\bname\s*=/.test(attrs)) {
      slots.add('');
    }
  }
}

function collectUnionType(ts: TsRuntime, node: TsNode, state: FusionPluginState): void {
  if (!ts.isTypeAliasDeclaration(node)) {
    return;
  }
  const aliasName = node.name.text;
  const literals: string[] = [];
  const refs: string[] = [];

  const inspectMember = (member: TsNode): void => {
    if (ts.isLiteralTypeNode(member)) {
      const lit = readStringLiteral(ts, member.literal);
      if (lit !== undefined) {
        literals.push(lit);
      }
    } else if (ts.isTypeReferenceNode(member) && ts.isIdentifier(member.typeName)) {
      refs.push(member.typeName.text);
    } else if (ts.isUnionTypeNode(member)) {
      for (const nested of member.types) {
        inspectMember(nested);
      }
    }
  };

  inspectMember(node.type);
  if (literals.length > 0 || refs.length > 0) {
    state.rawUnions.set(aliasName, { literals, refs });
  }
}

function resolveAllUnions(state: FusionPluginState): void {
  const resolveAlias = (name: string, visiting: Set<string>): string[] => {
    const cached = state.resolvedUnions.get(name);
    if (cached) {
      return cached;
    }
    if (visiting.has(name)) {
      return [];
    }
    const entry = state.rawUnions.get(name);
    if (!entry) {
      return [];
    }
    visiting.add(name);
    const values = new Set<string>(entry.literals);
    for (const ref of entry.refs) {
      for (const nested of resolveAlias(ref, visiting)) {
        values.add(nested);
      }
    }
    visiting.delete(name);
    const list = [...values];
    if (list.length > 0) {
      state.resolvedUnions.set(name, list);
    }
    return list;
  };

  for (const name of state.rawUnions.keys()) {
    resolveAlias(name, new Set<string>());
  }
}

function toDistModulePath(path: string): string {
  const normalized = path.replaceAll('\\', '/').replace(/^\.\//, '');
  if (normalized.startsWith('src/') && normalized.endsWith('.ts')) {
    return `dist/${normalized.slice(4, -3)}.js`;
  }
  return normalized;
}

function normalizeReference(ref?: Reference): void {
  if (ref?.module) {
    ref.module = toDistModulePath(ref.module);
  }
}

function isClassDeclaration(decl: Declaration): decl is ClassDeclaration {
  return decl.kind === 'class';
}

function formatTagFallbackDescription(tagName: string, className: string): string {
  return `Fusion \`<${tagName}>\` custom element (\`${className}\`).`;
}

function mergeCssParts(
  existing: CssPart[] | undefined,
  discovered: Set<string> | undefined,
): CssPart[] | undefined {
  if (!discovered || discovered.size === 0) {
    return existing;
  }
  const byName = new Map<string, CssPart>();
  for (const part of existing ?? []) {
    byName.set(part.name, part);
  }
  for (const name of discovered) {
    if (!byName.has(name)) {
      byName.set(name, { name });
    }
  }
  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function mergeSlots(
  existing: Slot[] | undefined,
  discovered: Set<string> | undefined,
): Slot[] | undefined {
  if (!discovered || discovered.size === 0) {
    return existing;
  }
  const byName = new Map<string, Slot>();
  for (const slot of existing ?? []) {
    byName.set(slot.name, slot);
  }
  for (const name of discovered) {
    if (!byName.has(name)) {
      byName.set(name, {
        name,
        description: name === '' ? 'Default slot content.' : undefined,
      });
    }
  }
  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function mergeEvents(
  existing: CemEvent[] | undefined,
  discovered: Set<string> | undefined,
): CemEvent[] | undefined {
  if (!discovered || discovered.size === 0) {
    return existing;
  }
  const byName = new Map<string, CemEvent>();
  for (const event of existing ?? []) {
    byName.set(event.name, event);
  }
  for (const name of discovered) {
    if (!byName.has(name)) {
      byName.set(name, {
        name,
        type: { text: 'CustomEvent' },
      });
    }
  }
  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function collectClassMetadata(
  ts: TsRuntime,
  cls: TsClassDeclaration,
  state: FusionPluginState,
): void {
  const className = cls.name?.text;
  if (!className) {
    return;
  }
  for (const member of cls.members) {
    if (!ts.isPropertyDeclaration(member) || !member.initializer) {
      continue;
    }
    const isStatic = member.modifiers?.some((mod) => mod.kind === ts.SyntaxKind.StaticKeyword);
    if (!isStatic || !ts.isIdentifier(member.name) || member.name.text !== 'tagName') {
      continue;
    }
    const tagLiteral = readStringLiteral(ts, member.initializer);
    if (tagLiteral?.includes('-')) {
      state.pendingTagBindings.push({
        className,
        tagRef: tagLiteral,
        isLiteral: true,
      });
    }
  }
}

/**
 * Custom Elements Manifest analyzer plugin tailored to Fusion Lit 3 packages.
 *
 * Resolves constant-based `customElements.define(FUSION_*_TAG, Class)` registrations,
 * `static readonly tagName = 'fwc-...'` A2UI catalog elements, `HTMLElementTagNameMap`
 * declarations, template CSS parts/slots, dispatched `CustomEvent` names, and string-union
 * type aliases. Normalizes module paths to published `dist/*.js` files and upgrades the
 * manifest schema version to `2.1.0`.
 */
export function fusionElementsPlugin(state: FusionPluginState): CemPlugin {
  return {
    name: 'fusion-elements',

    collectPhase({ ts, node }) {
      // 1. Collect string constants (e.g. export const FUSION_BUTTON_TAG = 'fwc-button')
      if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer) {
        const value = readStringLiteral(ts, node.initializer);
        if (value?.includes('-')) {
          state.tagConstants.set(node.name.text, value);
        }
      }

      // 2. Collect string literal union type aliases for VS Code IntelliSense value sets
      collectUnionType(ts, node, state);

      // 3. Collect customElements.define(TAG, Class)
      if (
        ts.isCallExpression(node) &&
        ts.isPropertyAccessExpression(node.expression) &&
        ts.isIdentifier(node.expression.expression) &&
        node.expression.expression.text === 'customElements' &&
        node.expression.name.text === 'define' &&
        node.arguments.length >= 2
      ) {
        const tagArg = node.arguments[0];
        const classArg = node.arguments[1];
        if (tagArg && classArg && ts.isIdentifier(classArg)) {
          const literal = readStringLiteral(ts, tagArg);
          if (literal) {
            state.pendingTagBindings.push({
              className: classArg.text,
              tagRef: literal,
              isLiteral: true,
            });
          } else {
            const unwrappedTag = unwrapExpression(ts, tagArg);
            if (ts.isIdentifier(unwrappedTag)) {
              state.pendingTagBindings.push({
                className: classArg.text,
                tagRef: unwrappedTag.text,
                isLiteral: false,
              });
            }
          }
        }
      }

      // 4. Collect `static readonly tagName = 'fwc-...'` on Lit/A2UI element classes
      if (ts.isClassDeclaration(node)) {
        collectClassMetadata(ts, node, state);
      }

      // 5. Collect `interface HTMLElementTagNameMap { [TAG_CONST]: ClassName }`
      if (ts.isInterfaceDeclaration(node) && node.name.text === 'HTMLElementTagNameMap') {
        for (const member of node.members) {
          if (!ts.isPropertySignature(member) || !member.type) {
            continue;
          }
          if (!ts.isTypeReferenceNode(member.type) || !ts.isIdentifier(member.type.typeName)) {
            continue;
          }
          const className = member.type.typeName.text;
          const literalKey = readStringLiteral(ts, member.name);
          if (literalKey?.includes('-')) {
            state.pendingTagBindings.push({ className, tagRef: literalKey, isLiteral: true });
          } else if (ts.isComputedPropertyName(member.name)) {
            const expr = unwrapExpression(ts, member.name.expression);
            if (ts.isIdentifier(expr)) {
              state.pendingTagBindings.push({ className, tagRef: expr.text, isLiteral: false });
            }
          }
        }
      }

      // 6. Collect `part="..."` and `<slot>` from html`...` tagged templates inside classes
      if (
        ts.isTaggedTemplateExpression(node) &&
        ts.isIdentifier(node.tag) &&
        node.tag.text === 'html'
      ) {
        const className = findEnclosingClassName(ts, node);
        if (className) {
          const parts = getOrCreateSet(state.templateParts, className);
          const slots = getOrCreateSet(state.templateSlots, className);
          const templateText = extractTemplateText(ts, node.template);
          if (templateText) {
            scanHtmlTemplateChunk(templateText, parts, slots);
          }
        }
      }

      // 7. Collect `new CustomEvent('event-name', ...)` inside classes
      if (
        ts.isNewExpression(node) &&
        ts.isIdentifier(node.expression) &&
        node.expression.text === 'CustomEvent' &&
        node.arguments &&
        node.arguments.length >= 1
      ) {
        const firstArg = node.arguments[0];
        const eventName = firstArg ? readStringLiteral(ts, firstArg) : undefined;
        const className = eventName ? findEnclosingClassName(ts, node) : undefined;
        if (eventName && className) {
          getOrCreateSet(state.dispatchedEvents, className).add(eventName);
        }
      }
    },

    packageLinkPhase({ customElementsManifest }: { customElementsManifest: Package }) {
      resolveAllUnions(state);

      // Build resolved className -> tagName map
      const classToTag = new Map<string, string>();
      for (const binding of state.pendingTagBindings) {
        const resolved = binding.isLiteral
          ? binding.tagRef
          : state.tagConstants.get(binding.tagRef);
        if (resolved?.includes('-') && !classToTag.has(binding.className)) {
          classToTag.set(binding.className, resolved);
        }
      }

      // Normalize paths and enrich custom element declarations
      for (const mod of customElementsManifest.modules as JavaScriptModule[]) {
        mod.path = toDistModulePath(mod.path);

        const resolvedExports: Export[] = [];
        const seenCeExports = new Set<string>();

        for (const exp of (mod.exports ?? []) as Export[]) {
          normalizeReference(exp.declaration);
          if (exp.kind === 'custom-element-definition') {
            const fixedName =
              (exp.declaration?.name ? classToTag.get(exp.declaration.name) : undefined) ??
              state.tagConstants.get(exp.name) ??
              exp.name;
            if (!fixedName.includes('-')) {
              continue;
            }
            exp.name = fixedName;
            if (seenCeExports.has(fixedName)) {
              continue;
            }
            seenCeExports.add(fixedName);
          }
          resolvedExports.push(exp);
        }

        mod.exports = resolvedExports;

        for (const decl of mod.declarations ?? []) {
          if (!isClassDeclaration(decl)) {
            continue;
          }

          normalizeReference(decl.superclass);
          for (const member of decl.members ?? []) {
            normalizeReference(member.inheritedFrom);
          }

          const ceDecl = decl as CustomElementDeclaration;
          const rawExistingTag = ceDecl.tagName
            ? (state.tagConstants.get(ceDecl.tagName) ?? ceDecl.tagName)
            : undefined;
          const resolvedTag =
            classToTag.get(decl.name) ??
            (rawExistingTag?.includes('-') ? rawExistingTag : undefined);

          if (!resolvedTag) {
            continue;
          }

          ceDecl.customElement = true;
          ceDecl.tagName = resolvedTag;

          if (!ceDecl.description || ceDecl.description.trim().length === 0) {
            ceDecl.description = formatTagFallbackDescription(resolvedTag, decl.name);
          }

          const mergedParts = mergeCssParts(ceDecl.cssParts, state.templateParts.get(decl.name));
          if (mergedParts && mergedParts.length > 0) {
            ceDecl.cssParts = mergedParts;
          }

          const mergedSlots = mergeSlots(ceDecl.slots, state.templateSlots.get(decl.name));
          if (mergedSlots && mergedSlots.length > 0) {
            ceDecl.slots = mergedSlots;
          }

          const mergedEvents = mergeEvents(ceDecl.events, state.dispatchedEvents.get(decl.name));
          if (mergedEvents && mergedEvents.length > 0) {
            ceDecl.events = mergedEvents;
          }

          if (!seenCeExports.has(resolvedTag)) {
            mod.exports.push({
              kind: 'custom-element-definition',
              name: resolvedTag,
              declaration: {
                name: decl.name,
                module: mod.path,
              },
            });
            seenCeExports.add(resolvedTag);
          }
        }
      }

      customElementsManifest.schemaVersion = '2.1.0';
      customElementsManifest.modules.sort((a, b) => a.path.localeCompare(b.path));
    },
  };
}
