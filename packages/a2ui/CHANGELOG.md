# @equinor/fusion-components-a2ui

## 0.1.0-preview.4

### Minor Changes

- 5cb4e1c: Generate and publish Custom Elements Manifest v2.1.0 (`dist/custom-elements.json`) and VS Code HTML Custom Data v1.1 (`dist/vscode.html-custom-data.json`) for all four Lit packages, declared via `"customElements"` and package `exports`.

### Patch Changes

- 888a216: Resolve Wave 3 visual design, accessibility, and A2UI audit findings:
  
  - Guard bubbling `change`/`input` events in A2UI `Tabs`, `Slider`, and `ChoicePicker` so descendant form controls never trigger uncaught `TypeError`s.
  - Emit `fusion-a2ui-data-change` (`onDataChange`) and expose `getDataModel()` on `<fwc-a2ui-surface>` for live reactive data model inspection.
  - Replace step-13 near-black EDS v2 tokens across A2UI error messages, `<fwc-image-compare>`, and `<fwc-segmented-control-item>`; use a theme-invariant dark scrim for image-compare labels; use valid EDS v2 header typography tokens in `<fwc-empty-state>`; and make A2UI `TextField` span full container width.
  - Constrain `<fwc-tabs>` width and enable horizontal tablist scrolling to prevent mobile viewport overflow.
  - Expose `aria-disabled="true"` on non-clickable `<fwc-stepper>` buttons when `forceOrder` is active.
  - Mirror `<fwc-tooltip>` description onto the slotted focusable trigger via `aria-description` with automatic cleanup on disable/disconnect.
- Updated dependencies [5cb4e1c]
- Updated dependencies [888a216]
  - @equinor/fusion-components-web@0.1.0-preview.3

## 0.1.0-preview.3

### Minor Changes

- 71d1deb: Expand `@equinor/fusion-components-web-a2ui` A2UI v1.0 catalog with EDS v2 `basicCatalog` overrides (`Text` → `<fwc-typography>`, `Card` → `<fwc-card>`, `Tabs` → `<fwc-tabs>`, `Modal` → `<fwc-dialog>`, `Slider` → `<fwc-slider>`) and Fusion domain extensions (`Banner` → `<fwc-banner>`, `EmptyState` → `<fwc-empty-state>`, `Switch` → `<fwc-switch>`, `Table` → `<fwc-table>`).

## 0.1.0-preview.2

### Patch Changes

- Updated dependencies [56fea27]
- Updated dependencies [227f7db]
- Updated dependencies [cbb4ecd]
- Updated dependencies [ac7ac33]
- Updated dependencies [e87dc54]
  - @equinor/fusion-components-web@0.1.0-preview.2

## 0.1.0-preview.1

### Minor Changes

- 007bb11: Rename Lit 3 add-on packages to make their web-component runtime explicit (`@equinor/fusion-components-web-a2ui`, `@equinor/fusion-components-web-markdown`, `@equinor/fusion-components-web-framework`) and remove React wrappers from `@equinor/fusion-components-web-markdown` so it remains a pure web-component package.

### Patch Changes

- Updated dependencies [5a3bdee]
- Updated dependencies [cb99fd7]
  - @equinor/fusion-components-web@0.1.0-preview.1

## 0.1.0-preview.0

### Minor Changes

- 7e54b5a: Initial preview release of the consolidated Equinor Fusion Components packages (`web`, `react`, `a2ui`, `markdown`, `framework`, and code-split CDN bundle).

### Patch Changes

- Updated dependencies [7e54b5a]
  - @equinor/fusion-components-web@0.1.0-preview.0
