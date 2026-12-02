# Fusion Components

Consolidated visual component monorepo for Equinor Fusion — Web Components (Lit 3 + EDS v2 tokens), React wrappers (`@lit/react`), an A2UI v1.0 catalog + `<fusion-a2ui-surface>`, and an Astro documentation & interactive playground site.

## Repository layout

```text
equinor/fusion-components/
├── packages/web/      # @equinor/fusion-components-web   — Lit 3 + @equinor/eds-tokens v2 (zero MWC)
├── packages/react/    # @equinor/fusion-components-react — Core React wrappers + /a2ui namespace
├── packages/a2ui/     # @equinor/fusion-components-a2ui  — @a2ui/web_core + @a2ui/lit catalog + <fusion-a2ui-surface>
└── apps/docs/         # @equinor/fusion-components-docs  — Astro site + interactive playground
```

All publishable packages expose tree-shakeable subpath exports (for example `@equinor/fusion-components-web/button`, `@equinor/fusion-components-react/checkbox`, `@equinor/fusion-components-react/a2ui`) and explicit `sideEffects` declarations so bundler consumers (especially React apps) only include components they actually use without pulling in unrelated `customElements.define(...)` side effects or A2UI runtimes.

React A2UI components (`A2uiSurface` and catalog exports) are intentionally isolated under `@equinor/fusion-components-react/a2ui` (and `@equinor/fusion-components-react/a2ui/surface`) rather than the root `@equinor/fusion-components-react` barrel.

## Wave 1 components

- **Form controls**: `button`, `icon-button`, `checkbox`, `radio`, `switch`, `textinput`, `textarea`, `formfield`
- **Display primitives**: `avatar`, `badge`, `chip`, `divider`, `icon`, `skeleton`, `progress-indicator` (`fusion-circular-progress`, `fusion-dots-progress`, `fusion-star-progress`)
- **A2UI v1.0 Fusion catalog overrides**: `Button`, `Badge`, `CheckBox`, `TextField` (`shortText` / `longText` / `number` / `obscured`), `Divider`, `Icon`

## Direct-DOM (zero-compile) browser bundles

`packages/web` ships both standard npm ESM + `.d.ts` modules for bundlers and self-contained browser-ready ESM bundles under `dist/bundle/` (zero bare specifiers):

- `@equinor/fusion-components-web/bundle` — all Wave 1 web components
- `@equinor/fusion-components-web/bundle/<component>` — standalone per-component bundles (for example `/bundle/button`, `/bundle/checkbox`, `/bundle/textinput`, `/bundle/progress-indicator`)
- `@equinor/fusion-components-web/bundle/tokens.css` — standalone inlined EDS v2 CSS tokens

Plain HTML pages can load them directly with no build step or import map:

```html
<link rel="stylesheet" href="./dist/bundle/tokens.css" />
<script type="module" src="./dist/bundle/button.js"></script>
<fusion-button variant="primary">Save</fusion-button>
```

## Package boundary for heavy engines

Core visual primitives live in `packages/web`, `packages/react`, and `packages/a2ui`. Heavy third-party engines (such as Markdown/ProseMirror editors or AG Grid data tables) will live in dedicated packages rather than the core packages so core bundles remain lean and tree-shakeable.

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

## Toolchain

- **Package manager**: `pnpm` workspaces
- **Language**: TypeScript (`tsconfig.base.json`)
- **Formatting & linting**: Biome (`pnpm check`, `pnpm check:fix`)
- **Testing**: Vitest + happy-dom (`pnpm test`)
- **Versioning & releases**: Changesets (`pnpm changeset`)
- **Agent context (APM)**: Managed via `apm.yml` and `apm.lock.yaml` (`apm install --frozen`). Automated APM updates are owned by Fusion Greenkeeper.
