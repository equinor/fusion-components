import type { Module, Package } from 'custom-elements-manifest/schema';

export interface TsNode {
  readonly kind: number;
  readonly parent?: TsNode;
  readonly text?: string;
  readonly escapedText?: string;
  getText?(sourceFile?: TsSourceFile): string;
}

export interface TsSourceFile extends TsNode {
  readonly fileName: string;
  readonly text: string;
}

export interface TsIdentifier extends TsNode {
  readonly text: string;
}

export interface TsStringLiteralLike extends TsNode {
  readonly text: string;
}

export interface TsVariableDeclaration extends TsNode {
  readonly name: TsNode;
  readonly initializer?: TsNode;
}

export interface TsCallExpression extends TsNode {
  readonly expression: TsNode;
  readonly arguments: readonly TsNode[];
}

export interface TsPropertyAccessExpression extends TsNode {
  readonly expression: TsNode;
  readonly name: TsIdentifier;
}

export interface TsClassDeclaration extends TsNode {
  readonly name?: TsIdentifier;
  readonly members: readonly TsNode[];
}

export interface TsPropertyDeclaration extends TsNode {
  readonly name: TsNode;
  readonly modifiers?: readonly TsNode[];
  readonly initializer?: TsNode;
}

export interface TsInterfaceDeclaration extends TsNode {
  readonly name: TsIdentifier;
  readonly members: readonly TsNode[];
}

export interface TsPropertySignature extends TsNode {
  readonly name: TsNode;
  readonly type?: TsNode;
}

export interface TsComputedPropertyName extends TsNode {
  readonly expression: TsNode;
}

export interface TsTypeAliasDeclaration extends TsNode {
  readonly name: TsIdentifier;
  readonly type: TsNode;
}

export interface TsUnionTypeNode extends TsNode {
  readonly types: readonly TsNode[];
}

export interface TsLiteralTypeNode extends TsNode {
  readonly literal: TsNode;
}

export interface TsTypeReferenceNode extends TsNode {
  readonly typeName: TsNode;
}

export interface TsAsExpression extends TsNode {
  readonly expression: TsNode;
}

export interface TsNewExpression extends TsNode {
  readonly expression: TsNode;
  readonly arguments?: readonly TsNode[];
}

export interface TsTaggedTemplateExpression extends TsNode {
  readonly tag: TsNode;
  readonly template: TsNode;
}

export interface TsTemplateExpression extends TsNode {
  readonly head: TsStringLiteralLike;
  readonly templateSpans: readonly { readonly literal: TsStringLiteralLike }[];
}

export interface TsRuntime {
  readonly ScriptTarget: { readonly ESNext: number };
  readonly SyntaxKind: { readonly StaticKeyword: number };
  createSourceFile(
    fileName: string,
    sourceText: string,
    languageVersion: number,
    setParentNodes?: boolean,
  ): TsSourceFile;
  forEachChild(node: TsNode, cbNode: (node: TsNode) => void): void;
  isIdentifier(node: TsNode): node is TsIdentifier;
  isStringLiteral(node: TsNode): node is TsStringLiteralLike;
  isNoSubstitutionTemplateLiteral(node: TsNode): node is TsStringLiteralLike;
  isVariableDeclaration(node: TsNode): node is TsVariableDeclaration;
  isCallExpression(node: TsNode): node is TsCallExpression;
  isPropertyAccessExpression(node: TsNode): node is TsPropertyAccessExpression;
  isClassDeclaration(node: TsNode): node is TsClassDeclaration;
  isPropertyDeclaration(node: TsNode): node is TsPropertyDeclaration;
  isInterfaceDeclaration(node: TsNode): node is TsInterfaceDeclaration;
  isPropertySignature(node: TsNode): node is TsPropertySignature;
  isComputedPropertyName(node: TsNode): node is TsComputedPropertyName;
  isTypeAliasDeclaration(node: TsNode): node is TsTypeAliasDeclaration;
  isUnionTypeNode(node: TsNode): node is TsUnionTypeNode;
  isLiteralTypeNode(node: TsNode): node is TsLiteralTypeNode;
  isTypeReferenceNode(node: TsNode): node is TsTypeReferenceNode;
  isAsExpression(node: TsNode): node is TsAsExpression;
  isParenthesizedExpression(node: TsNode): node is TsAsExpression;
  isNewExpression(node: TsNode): node is TsNewExpression;
  isTaggedTemplateExpression(node: TsNode): node is TsTaggedTemplateExpression;
  isTemplateExpression(node: TsNode): node is TsTemplateExpression;
}

export interface CemPlugin {
  name: string;
  initialize?(params: {
    ts: TsRuntime;
    customElementsManifest: Package;
    context: Record<string, unknown>;
  }): void;
  collectPhase?(params: { ts: TsRuntime; node: TsNode; context: Record<string, unknown> }): void;
  analyzePhase?(params: {
    ts: TsRuntime;
    node: TsNode;
    moduleDoc: Partial<Module>;
    context: Record<string, unknown>;
  }): void;
  moduleLinkPhase?(params: {
    ts: TsRuntime;
    moduleDoc: Module;
    context: Record<string, unknown>;
  }): void;
  packageLinkPhase?(params: {
    customElementsManifest: Package;
    context: Record<string, unknown>;
  }): void;
}
