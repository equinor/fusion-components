declare module '@custom-elements-manifest/analyzer' {
  export function create(options: {
    modules: readonly import('./ts-ast.js').TsSourceFile[];
    plugins?: readonly import('./ts-ast.js').CemPlugin[];
    context?: Record<string, unknown>;
  }): import('custom-elements-manifest/schema').Package;
  export const ts: import('./ts-ast.js').TsRuntime;
}

declare module '@custom-elements-manifest/analyzer/src/features/framework-plugins/lit/lit.js' {
  export function litPlugin(): import('./ts-ast.js').CemPlugin[];
}
