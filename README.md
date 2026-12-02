# Fusion Components

Consolidated visual component monorepo for Equinor Fusion — Web Components (Lit 3 + EDS v2 tokens), React wrappers (`@lit/react`), an A2UI v1.0 catalog + `<fusion-a2ui-surface>`, and an Astro documentation & interactive playground site.

## Repository layout

```text
equinor/fusion-components/
├── packages/web/      # @equinor/fusion-components-web   — Lit 3 + @equinor/eds-tokens v2
├── packages/react/    # @equinor/fusion-components-react — React + @lit/react wrappers (web + surface)
├── packages/a2ui/     # @equinor/fusion-components-a2ui  — @a2ui/web_core + @a2ui/lit catalog + <fusion-a2ui-surface>
└── apps/docs/         # @equinor/fusion-components-docs  — Astro site + interactive playground
```

All publishable packages expose tree-shakeable subpath exports (for example `@equinor/fusion-components-web/button`, `@equinor/fusion-components-react/badge`, `@equinor/fusion-components-a2ui/surface`).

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
