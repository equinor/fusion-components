---
"@equinor/fusion-components-react": minor
"@equinor/fusion-components-react-a2ui": minor
---

Extract React A2UI wrappers (`A2uiSurface`, `FUSION_A2UI_CATALOG_ID`, `fusionCatalog`, `createFusionCatalog`, and related types) out of `@equinor/fusion-components-react` into a dedicated optional `@equinor/fusion-components-react-a2ui` package so `@equinor/fusion-components-react` has zero `@equinor/fusion-components-web-a2ui`, `@a2ui/*`, or `zod` dependencies.
