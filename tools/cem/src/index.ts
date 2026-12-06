export type { Package as CemPackage } from 'custom-elements-manifest/schema';
export {
  analyzePackage,
  generatePackageManifests,
  type PackageManifestResult,
} from './analyze.js';
export { mergeManifests, type PackageManifestInput } from './merge.js';
export {
  createFusionPluginState,
  type FusionPluginState,
  fusionElementsPlugin,
} from './plugin.js';
export {
  generateVsCodeCustomData,
  resolveAttributeValues,
  type VsCodeHtmlAttribute,
  type VsCodeHtmlCustomData,
  type VsCodeHtmlReference,
  type VsCodeHtmlTag,
  type VsCodeHtmlValue,
} from './vscode-custom-data.js';
