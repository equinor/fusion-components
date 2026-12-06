# @equinor/fusion-components-react-a2ui

## 0.1.0-preview.1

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
  - @equinor/fusion-components-web-a2ui@0.1.0-preview.4

## 0.1.0-preview.0

### Minor Changes

- c3b5162: Extract React A2UI wrappers (`A2uiSurface`, `FUSION_A2UI_CATALOG_ID`, `fusionCatalog`, `createFusionCatalog`, and related types) out of `@equinor/fusion-components-react` into a dedicated optional `@equinor/fusion-components-react-a2ui` package so `@equinor/fusion-components-react` has zero `@equinor/fusion-components-web-a2ui`, `@a2ui/*`, or `zod` dependencies.

### Patch Changes

- Updated dependencies [71d1deb]
  - @equinor/fusion-components-web-a2ui@0.1.0-preview.3
