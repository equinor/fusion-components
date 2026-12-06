# @equinor/fusion-components

## 3.0.0-preview.3

### Patch Changes

- 888a216: Resolve Wave 3 visual design, accessibility, and A2UI audit findings:
  
  - Guard bubbling `change`/`input` events in A2UI `Tabs`, `Slider`, and `ChoicePicker` so descendant form controls never trigger uncaught `TypeError`s.
  - Emit `fusion-a2ui-data-change` (`onDataChange`) and expose `getDataModel()` on `<fwc-a2ui-surface>` for live reactive data model inspection.
  - Replace step-13 near-black EDS v2 tokens across A2UI error messages, `<fwc-image-compare>`, and `<fwc-segmented-control-item>`; use a theme-invariant dark scrim for image-compare labels; use valid EDS v2 header typography tokens in `<fwc-empty-state>`; and make A2UI `TextField` span full container width.
  - Constrain `<fwc-tabs>` width and enable horizontal tablist scrolling to prevent mobile viewport overflow.
  - Expose `aria-disabled="true"` on non-clickable `<fwc-stepper>` buttons when `forceOrder` is active.
  - Mirror `<fwc-tooltip>` description onto the slotted focusable trigger via `aria-description` with automatic cleanup on disable/disconnect.

## 3.0.0-preview.2

### Minor Changes

- 71d1deb: Expand `@equinor/fusion-components-web-a2ui` A2UI v1.0 catalog with EDS v2 `basicCatalog` overrides (`Text` → `<fwc-typography>`, `Card` → `<fwc-card>`, `Tabs` → `<fwc-tabs>`, `Modal` → `<fwc-dialog>`, `Slider` → `<fwc-slider>`) and Fusion domain extensions (`Banner` → `<fwc-banner>`, `EmptyState` → `<fwc-empty-state>`, `Switch` → `<fwc-switch>`, `Table` → `<fwc-table>`).

## 3.0.0-preview.1

### Minor Changes

- 56fea27: Port `ContextSelector` (`<fwc-context-selector>`, `ContextProvider`, `ContextSelector`, `ContextSearch`, `ContextClearEvent`) and modernized React `Filter` suite (`FilterProvider`, `FilterPanel`, `CheckboxFilter`, `SearchFilter`, `SelectionChips`, `ClearFilterButton`, `FilterContainer`, and filter hooks) styled with EDS v2 Light & Dark semantic tokens and registered across web, React, CDN, docs, and visual review.
- 227f7db: Add `SplitPanel` (`<fwc-split-panel>`), `SegmentedControl` (`<fwc-segmented-control>`, `<fwc-segmented-control-item>`), and `Slider` (`<fwc-slider>`) web components and tree-shakeable React wrappers styled with EDS v2 Light & Dark semantic tokens, registered across web bundles, CDN autoloader, docs workbenches, and visual/Playwright checks.
- cbb4ecd: Add EDS v2 Lit 3 `Table` (`<fwc-table>`, `<fwc-table-head>`, `<fwc-table-body>`, `<fwc-table-row>`, `<fwc-table-header-cell>`, `<fwc-table-cell>`) web components with React compound wrapper (`Table`, `Table.Head`, `Table.Body`, `Table.Row`, `Table.HeaderCell`, `Table.Cell`), CDN autoloader entries, interactive docs workbench, and Playwright alignment/interaction checks.
- ac7ac33: Add EDS v2 Lit 3 `Tabs` (`<fwc-tabs>`, `<fwc-tab>`, `<fwc-tab-panel>`) and `Stepper` (`<fwc-stepper>`, `<fwc-step>`) web components with React compound wrappers (`Tabs`, `Tab`, `TabPanel`, `TabProvider`, `useActiveTab`, `Stepper`, `Step`), CDN autoloader entries, interactive docs workbenches, and visual/Playwright checks.
- e87dc54: Add `Tooltip` (`<fwc-tooltip>`), `EmptyState` (`<fwc-empty-state>`), and `ImageCompare` (`<fwc-image-compare>`) web components with EDS v2 Light & Dark semantic tokens, tree-shakeable React wrappers, CDN autoloader & bundle entries, interactive docs workbenches, and Playwright interaction checks.

## 3.0.0-preview.0

### Major Changes

- 164c034: Reboot `@equinor/fusion-components` as v3, replacing the legacy `2.x` package with the consolidated code-split Lit 3 + EDS v2 browser ESM CDN distribution and automatic tag-discovery autoloader.

### Minor Changes

- 5a3bdee: Add `<fwc-dialog>` (native `<dialog>` modal with responsive sizes, EDS v2 Light/Dark tokens, and React compound `Dialog` wrapper) and `<fwc-side-sheet>` (ported from `@equinor/fusion-react-side-sheet` with native Pointer Events drag resize, fullscreen toggle, EDS v2 Light/Dark tokens, and React compound `SideSheet` wrapper), registered in the CDN autoloader and docs workbenches.
- cb99fd7: Add `<fwc-typography>`, `<fwc-banner>`, and `<fwc-card>` web components, tree-shakeable React wrappers (including `Banner.Icon` / `Banner.Message` / `Banner.Actions` and `Card.Header` / `Card.HeaderTitle` / `Card.Content` / `Card.Actions` / `Card.Media` compound helpers), CDN modules, and interactive documentation workbenches styled with EDS v2 tokens.

### Patch Changes

- 007bb11: Rename Lit 3 add-on packages to make their web-component runtime explicit (`@equinor/fusion-components-web-a2ui`, `@equinor/fusion-components-web-markdown`, `@equinor/fusion-components-web-framework`) and remove React wrappers from `@equinor/fusion-components-web-markdown` so it remains a pure web-component package.

## 0.1.0-preview.0

### Minor Changes

- 7e54b5a: Initial preview release of the consolidated Equinor Fusion Components packages (`web`, `react`, `a2ui`, `markdown`, `framework`, and code-split CDN bundle).
