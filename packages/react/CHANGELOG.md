# @equinor/fusion-components-react

## 0.1.0-preview.1

### Minor Changes

- 5a3bdee: Add `<fwc-dialog>` (native `<dialog>` modal with responsive sizes, EDS v2 Light/Dark tokens, and React compound `Dialog` wrapper) and `<fwc-side-sheet>` (ported from `@equinor/fusion-react-side-sheet` with native Pointer Events drag resize, fullscreen toggle, EDS v2 Light/Dark tokens, and React compound `SideSheet` wrapper), registered in the CDN autoloader and docs workbenches.
- cb99fd7: Add `<fwc-typography>`, `<fwc-banner>`, and `<fwc-card>` web components, tree-shakeable React wrappers (including `Banner.Icon` / `Banner.Message` / `Banner.Actions` and `Card.Header` / `Card.HeaderTitle` / `Card.Content` / `Card.Actions` / `Card.Media` compound helpers), CDN modules, and interactive documentation workbenches styled with EDS v2 tokens.

### Patch Changes

- 007bb11: Rename Lit 3 add-on packages to make their web-component runtime explicit (`@equinor/fusion-components-web-a2ui`, `@equinor/fusion-components-web-markdown`, `@equinor/fusion-components-web-framework`) and remove React wrappers from `@equinor/fusion-components-web-markdown` so it remains a pure web-component package.
- Updated dependencies [5a3bdee]
- Updated dependencies [007bb11]
- Updated dependencies [cb99fd7]
  - @equinor/fusion-components-web@0.1.0-preview.1
  - @equinor/fusion-components-web-a2ui@0.1.0-preview.1

## 0.1.0-preview.0

### Minor Changes

- 7e54b5a: Initial preview release of the consolidated Equinor Fusion Components packages (`web`, `react`, `a2ui`, `markdown`, `framework`, and code-split CDN bundle).

### Patch Changes

- Updated dependencies [7e54b5a]
  - @equinor/fusion-components-a2ui@0.1.0-preview.0
  - @equinor/fusion-components-web@0.1.0-preview.0
