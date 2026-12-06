import type {
  ClassDeclaration,
  Declaration,
  Export,
  JavaScriptModule,
  Package,
  Reference,
} from 'custom-elements-manifest/schema';

export interface PackageManifestInput {
  packageName: string;
  manifest: Package;
}

function qualifyPath(packageName: string, modulePath: string): string {
  const normalized = modulePath.replace(/^\.\//, '');
  return normalized.startsWith(`${packageName}/`) ? normalized : `${packageName}/${normalized}`;
}

function cloneReference(ref: Reference | undefined, packageName: string): Reference | undefined {
  if (!ref) {
    return undefined;
  }
  return {
    ...ref,
    ...(ref.module
      ? { module: qualifyPath(packageName, ref.module), package: ref.package ?? packageName }
      : {}),
  };
}

function cloneDeclaration(decl: Declaration, packageName: string): Declaration {
  if (decl.kind !== 'class') {
    return structuredClone(decl);
  }
  const cloned = structuredClone(decl) as ClassDeclaration;
  if (cloned.superclass) {
    cloned.superclass = cloneReference(cloned.superclass, packageName);
  }
  if (cloned.members) {
    for (const member of cloned.members) {
      if (member.inheritedFrom) {
        member.inheritedFrom = cloneReference(member.inheritedFrom, packageName);
      }
    }
  }
  return cloned;
}

function cloneExport(exp: Export, packageName: string): Export {
  const cloned = structuredClone(exp);
  if (cloned.declaration) {
    cloned.declaration = cloneReference(cloned.declaration, packageName) ?? cloned.declaration;
  }
  return cloned;
}

/**
 * Merges per-package Custom Elements Manifests into a single schema v2.1.0
 * manifest with package-qualified module paths so all packages can be served
 * from one unified API endpoint.
 */
export function mergeManifests(inputs: readonly PackageManifestInput[]): Package {
  const modules: JavaScriptModule[] = [];

  for (const { packageName, manifest } of inputs) {
    for (const mod of manifest.modules as JavaScriptModule[]) {
      const cloned: JavaScriptModule = {
        ...structuredClone(mod),
        path: qualifyPath(packageName, mod.path),
      };
      if (mod.declarations) {
        cloned.declarations = mod.declarations.map((decl) => cloneDeclaration(decl, packageName));
      }
      if (mod.exports) {
        cloned.exports = mod.exports.map((exp) => cloneExport(exp, packageName));
      }
      modules.push(cloned);
    }
  }

  modules.sort((a, b) => a.path.localeCompare(b.path));

  return {
    schemaVersion: '2.1.0',
    readme: '',
    modules,
  };
}
