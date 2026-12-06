# @equinor/fusion-components-react

## 0.1.0-preview.4

### Patch Changes

- Updated dependencies [5cb4e1c]
- Updated dependencies [888a216]
  - @equinor/fusion-components-web@0.1.0-preview.3

## 0.1.0-preview.3

### Minor Changes

- c3b5162: Extract React A2UI wrappers (`A2uiSurface`, `FUSION_A2UI_CATALOG_ID`, `fusionCatalog`, `createFusionCatalog`, and related types) out of `@equinor/fusion-components-react` into a dedicated optional `@equinor/fusion-components-react-a2ui` package so `@equinor/fusion-components-react` has zero `@equinor/fusion-components-web-a2ui`, `@a2ui/*`, or `zod` dependencies.

## 0.1.0-preview.2

### Minor Changes

- 56fea27: Port `ContextSelector` (`<fwc-context-selector>`, `ContextProvider`, `ContextSelector`, `ContextSearch`, `ContextClearEvent`) and modernized React `Filter` suite (`FilterProvider`, `FilterPanel`, `CheckboxFilter`, `SearchFilter`, `SelectionChips`, `ClearFilterButton`, `FilterContainer`, and filter hooks) styled with EDS v2 Light & Dark semantic tokens and registered across web, React, CDN, docs, and visual review.
- 227f7db: Add `SplitPanel` (`<fwc-split-panel>`), `SegmentedControl` (`<fwc-segmented-control>`, `<fwc-segmented-control-item>`), and `Slider` (`<fwc-slider>`) web components and tree-shakeable React wrappers styled with EDS v2 Light & Dark semantic tokens, registered across web bundles, CDN autoloader, docs workbenches, and visual/Playwright checks.
- cbb4ecd: Add EDS v2 Lit 3 `Table` (`<fwc-table>`, `<fwc-table-head>`, `<fwc-table-body>`, `<fwc-table-row>`, `<fwc-table-header-cell>`, `<fwc-table-cell>`) web components with React compound wrapper (`Table`, `Table.Head`, `Table.Body`, `Table.Row`, `Table.HeaderCell`, `Table.Cell`), CDN autoloader entries, interactive docs workbench, and Playwright alignment/interaction checks.
- ac7ac33: Add EDS v2 Lit 3 `Tabs` (`<fwc-tabs>`, `<fwc-tab>`, `<fwc-tab-panel>`) and `Stepper` (`<fwc-stepper>`, `<fwc-step>`) web components with React compound wrappers (`Tabs`, `Tab`, `TabPanel`, `TabProvider`, `useActiveTab`, `Stepper`, `Step`), CDN autoloader entries, interactive docs workbenches, and visual/Playwright checks.
- e87dc54: Add `Tooltip` (`<fwc-tooltip>`), `EmptyState` (`<fwc-empty-state>`), and `ImageCompare` (`<fwc-image-compare>`) web components with EDS v2 Light & Dark semantic tokens, tree-shakeable React wrappers, CDN autoloader & bundle entries, interactive docs workbenches, and Playwright interaction checks.

### Patch Changes

- Updated dependencies [56fea27]
- Updated dependencies [227f7db]
- Updated dependencies [cbb4ecd]
- Updated dependencies [ac7ac33]
- Updated dependencies [e87dc54]
  - @equinor/fusion-components-web@0.1.0-preview.2
  - @equinor/fusion-components-web-a2ui@0.1.0-preview.2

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
