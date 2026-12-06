# Fusion Components

**Live documentation & interactive playground:** [https://equinor.github.io/fusion-components/](https://equinor.github.io/fusion-components/)

Consolidated visual component monorepo for Equinor Fusion — Web Components (Lit 3 + EDS v2 tokens), React wrappers (`@lit/react`), an A2UI v1.0 catalog + `<fwc-a2ui-surface>`, an opt-in Fusion Framework integration package (`@equinor/fusion-components-web-framework`), and an Astro documentation & interactive playground site.

### Custom element naming schema

- **`fwc-*`**: Pure UI primitives and domain presentation components (Lit 3 + EDS v2, zero Fusion Framework runtime deps). Retains 1:1 canonical HTML tag continuity with legacy `fusion-web-components` so registering `@equinor/fusion-components-web` once at Fusion Portal boot upgrades existing apps seamlessly.
- **`fwc-a2ui-*`**: A2UI v1.0 surface renderer (`<fwc-a2ui-surface>`) driven by structured agent payloads.
- **`fwc-framework-*`**: Opt-in Fusion Framework host, optional module loaders, app loader, and connected providers (`<fwc-framework>`, `<fwc-framework-http>`, `<fwc-framework-app-module>`, `<fwc-framework-app-loader>`, `<fwc-framework-person-provider>`, `<fwc-framework-a2ui-host>`). Never exposed inside A2UI catalogs.

## Repository layout

```text
equinor/fusion-components/
├── packages/web/       # @equinor/fusion-components-web           — Lit 3 + @equinor/eds-tokens v2 (zero MWC, 44 elements)
│   ├── src/lib/        # Styled UI library primitives (20 modules: button, badge, checkbox, list, menu, select, ...)
│   └── src/custom/     # Fusion-specific / custom Lit components (8 modules: person, people, layout, page, date, ...)
├── packages/react/          # @equinor/fusion-components-react         — Core @lit/react wrappers (zero A2UI / AG Grid deps)
├── packages/react-a2ui/     # @equinor/fusion-components-react-a2ui    — Optional React A2UI surface wrapper & catalog helpers
├── packages/react-ag-grid/  # @equinor/fusion-components-react-ag-grid — Optional React AG Grid person cell & row change-tracking utils
├── packages/a2ui/           # @equinor/fusion-components-web-a2ui      — @a2ui/web_core + @a2ui/lit catalog + <fwc-a2ui-surface>
├── packages/markdown/       # @equinor/fusion-components-web-markdown  — Dedicated ProseMirror editor & Marked/Prism viewer
├── packages/framework/      # @equinor/fusion-components-web-framework — Declarative <fwc-framework>, module/app loaders & providers
├── packages/cdn/            # @equinor/fusion-components               — Code-split npm CDN distribution + autoloader.js
├── docs/                    # Working architecture RFCs (e.g. docs/framework-components-rfc.md)
└── apps/docs/               # @equinor/fusion-components-docs          — Astro site + interactive playground
```

Core UI packages (`web`, `react`, `a2ui`, `react-a2ui`, `markdown`) remain 100% free of `@equinor/fusion-framework*` runtime dependencies. All publishable packages expose tree-shakeable subpath exports (for example `@equinor/fusion-components-web/button`, `@equinor/fusion-components-react/checkbox`, `@equinor/fusion-components-react-a2ui/surface`, `@equinor/fusion-components-web-markdown/viewer`, `@equinor/fusion-components-web-framework/app`) and explicit `sideEffects` declarations so bundler consumers only include what they use.

React A2UI wrappers (`A2uiSurface` and catalog exports) live in the dedicated optional package `@equinor/fusion-components-react-a2ui` (and its `./surface` subpath) so `@equinor/fusion-components-react` stays completely free of `@a2ui/*` and `zod` dependencies.

## Included components (full `fusion-web-components` parity)

- **Form controls**: `button` (`fwc-button`, `fwc-link-button`), `icon-button` (`fwc-icon-button`, `fwc-icon-button-toggle`), `checkbox`, `radio`, `switch`, `textinput`, `textarea`, `formfield`, `select`, `searchable-dropdown`
- **Display & utility**: `avatar`, `badge`, `chip`, `divider`, `icon`, `skeleton`, `progress-indicator` (`fwc-circular-progress`, `fwc-dots-progress`, `fwc-star-progress`), `ripple`, `intersection`, `picture`, `date` (`fwc-datetime`, `fwc-daterange`)
- **Overlays, lists & layout**: `popover` (`@floating-ui/dom`), `list` (`fwc-list`, `fwc-list-item`, `fwc-check-list-item`, `fwc-radio-list-item`), `menu` (`@floating-ui/dom`), `layout`, `page` (`fwc-page`, `fwc-page-header`)
- **Domain (Person & People)**: `person` (`fwc-person-provider`, `fwc-person-avatar`, `fwc-person-card`, `fwc-person-list-item`, `fwc-person-table-cell`, `fwc-person-select`), `people` (`fwc-people-viewer`, `fwc-people-picker`)
- **Dedicated heavy package (`@equinor/fusion-components-web-markdown`)**: `fwc-markdown-viewer` (Marked + Prism) and `fwc-markdown-editor` (ProseMirror), with `./viewer`, `./editor`, and zero-bare-specifier `./bundle/*` entrypoints
- **Dedicated AG Grid package (`@equinor/fusion-components-react-ag-grid`)**: `agGridPersonCell`, `PersonCellRender`, `PersonTooltip`, `PersonPopover`, `personSort`, `usePersonCellData`, and row change-tracking helpers (`StatusComponent`, `StatusIcon`, `addInitialProps`, `createStatusField`, `defaultValueGetter`, `defaultValueSetter`, `getDefaultId`), with `./person-cell` and `./utils` subpaths and isolated `ag-grid-community` peer dependencies
- **A2UI v1.0 Fusion catalog overrides**: `Button`, `Badge`, `CheckBox`, `ChoicePicker`, `TextField` (`shortText` / `longText` / `number` / `obscured`), `Divider`, `Icon`

## Direct-DOM CDN (`@equinor/fusion-components`) & `<fwc-theme>`

`packages/cdn` (`@equinor/fusion-components`) publishes a **code-split browser ESM distribution** with zero bare specifiers and shared runtime chunks (`dist/chunks/*`) directly to npm, ready for `cdn.jsdelivr.net`, `unpkg.com`, or `esm.sh`:

- **One-script autoloader + scoped `<fwc-theme>`** (zero `<link>` tags, zero `:root` pollution, lazy-loads only tags present in DOM):

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>

<fwc-theme color-scheme="light">
  <fwc-button variant="primary">Save</fwc-button>
  <fwc-badge tone="success" emphasis="subtle">Ready</fwc-badge>
</fwc-theme>
```

- **One-by-one code-split imports** (share cached Lit / Floating UI chunks across entries):

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"></script>
<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/button.js"></script>
<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/badge.js"></script>
```

- **Optional zero-FOUC CSS**: `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/tokens.css" />` for SSR/static HTML pages before JS upgrades.
- Heavy packages live under isolated CDN subpaths (`/dist/markdown/editor.js`, `/dist/markdown/viewer.js`, `/dist/a2ui/surface.js`, `/dist/framework/*.js`) and are never fetched unless used.

## VS Code IntelliSense & Custom Elements Manifest

Every Lit package (`@equinor/fusion-components-web`, `-web-a2ui`, `-web-markdown`, `-web-framework`) ships a standard Custom Elements Manifest v2.1.0 (`./custom-elements.json`, declared via `"customElements"` in `package.json`) and VS Code HTML Custom Data v1.1 (`./vscode.html-custom-data.json`).

Add the following to `.vscode/settings.json` for `<fwc-*>` tag, attribute, and enum autocomplete in HTML and Lit templates:

```json
{
  "html.customData": [
    "./node_modules/@equinor/fusion-components-web/dist/vscode.html-custom-data.json"
  ]
}
```

Include the optional packages (`-web-a2ui`, `-web-markdown`, `-web-framework`) in `html.customData` if you use them. A merged machine-readable manifest covering all four Lit packages is also published at [https://equinor.github.io/fusion-components/api/custom-elements.json](https://equinor.github.io/fusion-components/api/custom-elements.json).

## Package boundary for heavy engines

Core visual primitives live in `packages/web`, `packages/react`, and `packages/a2ui`. Heavy third-party engines (such as Markdown/ProseMirror editors or AG Grid data tables) will live in dedicated packages rather than the core packages so core bundles remain lean and tree-shakeable.

## Installing Preview Packages

Preview builds (`0.1.0-preview.*`) are published directly to **npmjs.org** under the `preview` dist-tag via Changesets and npm trusted publishing (OIDC) — no `.npmrc` overrides or GitHub Packages PAT required:

```bash
pnpm add @equinor/fusion-components-web@preview

# Optional packages
pnpm add @equinor/fusion-components-react@preview
pnpm add @equinor/fusion-components-react-a2ui@preview
pnpm add @equinor/fusion-components-react-ag-grid@preview
pnpm add @equinor/fusion-components-web-a2ui@preview
pnpm add @equinor/fusion-components-web-markdown@preview
pnpm add @equinor/fusion-components-web-framework@preview
pnpm add @equinor/fusion-components@preview # self-contained code-split CDN bundle
```

Because preview releases are published to `npmjs.org`, jsDelivr mirrors `@preview` automatically (for example `https://cdn.jsdelivr.net/npm/@equinor/fusion-components@preview/dist/autoloader.js`).

## Releasing & npm Trusted Publishing

All npm publishing runs from [`.github/workflows/release.yml`](.github/workflows/release.yml) using GitHub OIDC (`environment: npm`, `id-token: write`) with zero static `NPM_TOKEN` secrets:

- **Push to `main`**: runs `changesets/action` (`select-mode` → `version` or `publish`), publishing `--tag preview` while `.changeset/pre.json` is active and `--tag latest` once pre-mode exits.
- **Manual `workflow_dispatch`**: publishes a snapshot under a validated dist-tag (default `snapshot`; `latest` and `preview` are reserved).

### One-time maintainer bootstrap

Before the first publish succeeds:

1. Create GitHub repository environment **`npm`** with deployment branch policy restricted to **`main`** only.
2. Reserve/bootstrap the 8 public packages on `npmjs.org` (`@equinor/fusion-components`, `@equinor/fusion-components-web`, `@equinor/fusion-components-web-a2ui`, `@equinor/fusion-components-web-markdown`, `@equinor/fusion-components-web-framework`, `@equinor/fusion-components-react`, `@equinor/fusion-components-react-a2ui`, `@equinor/fusion-components-react-ag-grid`) and bind each package's **Trusted Publisher** to:
   - **Repository**: `equinor/fusion-components`
   - **Workflow**: `release.yml`
   - **Environment**: `npm`

## Getting started

```bash
pnpm install
pnpm build
pnpm test
pnpm check
```

Start the interactive Astro playground locally:

```bash
pnpm dev:docs
```

Run Playwright visual baselines & interactive PR review locally (see [Visual & Interactive PR Review](docs/visual-review.md)):

```bash
pnpm visual:baseline
pnpm visual:review
```

## Toolchain

- **Package manager**: `pnpm` workspaces
- **Language**: TypeScript (`tsconfig.base.json`)
- **Formatting & linting**: Biome (`pnpm check`, `pnpm check:fix`, `pnpm lint:biome`) + Fusion Lint (`pnpm lint:fusion`, `pnpm lint`)
- **Testing**: Vitest + happy-dom (`pnpm test`)
- **Versioning & releases**: Changesets (`pnpm changeset`)
- **Agent context (APM)**: Managed via `apm.yml` and `apm.lock.yaml` (`apm install --frozen`). Automated APM updates are owned by Fusion Greenkeeper.
