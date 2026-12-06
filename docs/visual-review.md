# Visual & Interactive PR Review

`equinor/fusion-components` runs a zero-server, Chromatic-like visual and interactive review pipeline on GitHub Pages for every same-repo pull request. Reviewers can interact directly with live PR components, compare `main` vs PR side-by-side, inspect Light/Dark pixel diffs, and review automated Playwright behavioral assertions.

## Reviewer workflow

1. **Open the Review Cockpit** from the sticky PR comment (`🎨 Visual & Interactive PR Review`) or the commit status link:
   - `https://equinor.github.io/fusion-components/previews/pr-<n>/review/`
2. **Inspect components** across four tabs per workbench/studio:
   - **Live Interactive (PR)** — embeds the PR's real component workbench (`?embed=1&theme=light|dark`) so you can click, type, toggle controls, open dialogs, and resize side sheets.
   - **Live Main vs PR** — embeds `main` and the PR side-by-side with synchronized Light/Dark theming.
   - **Visual Diff** — switches between **Side-by-Side**, **Curtain Slider**, and **Pixel Diff** modes for both Light and Dark snapshots.
   - **Interaction Checks** — shows pass/fail results and timings for all automated Playwright assertions.
3. **Track progress & approve visual changes** (when 0 interaction checks fail):
   - Mark inspected components as reviewed in the cockpit (persisted per PR commit in `localStorage`; press `R` to toggle) and use **Approve PR on GitHub ↗** once ready.
   - **Approve the PR on GitHub** (requires `write`+ repository permission) — `.github/workflows/visual-approve.yml` automatically applies `visual:approved` and flips `Visual & Interactive Review` to green when `manifest.headSha === pr.head.sha` and `summary.interactionsFailed === 0`.
   - For self-authored PRs (where GitHub disallows approving your own PR), add the `visual:approved` label or comment `/visual-approve` as an optional shortcut.
   - Pushing a new commit (`synchronize`) automatically clears `visual:approved` so updated commits require fresh approval.
   - Functional interaction failures fail the CI job directly and **cannot** be bypassed by visual approval.

## Running locally

Build packages and docs, capture a baseline, and generate a local Review Cockpit:

```bash
pnpm build
pnpm visual:baseline
pnpm visual:review
```

To iterate quickly on specific components:

```bash
pnpm visual:capture -- --mode review \
  --baseline-dir .visual-review/baselines \
  --out-dir .visual-review/review \
  --targets button,dialog,side-sheet
```

Open `.visual-review/review/index.html` over any local static HTTP server (for example `npx serve .visual-review/review`).

### Query parameters in `apps/docs`

- `?embed=1` — hides top navigation, sidebar, breadcrumbs, page header, pager, and footer so the interactive workbench fills an iframe cleanly.
- `?theme=light` / `?theme=dark` — applies the initial color scheme before paint without overriding manual toggling afterward.

## GitHub Actions architecture

The `github-pages` environment remains restricted to `main` (`build_type: workflow`). Production docs (`/`), main visual baselines (`/baselines/`), and active PR previews (`/previews/pr-<n>/`) are stored in an orphan `gh-pages` branch synced atomically via `scripts/visual/gh-pages-sync.sh`:

| Workflow                                               | Trigger                                                                                              | Responsibility                                                                                                                                                                                    |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `📚 Deploy Docs` (`pages.yml`)                         | `push` (`main`), `workflow_run`, `workflow_dispatch`                                                 | Refreshes `/` + `/baselines/` on `main`, and deploys `gh-pages` to GitHub Pages under `environment: github-pages`.                                                                                |
| `🎨 Visual & Interactive Review` (`visual-review.yml`) | `pull_request` (`opened`, `synchronize`, `reopened`)                                                 | Same-repo PRs only (external forks skipped cleanly). Builds PR docs, runs Playwright capture/diff/interactions, publishes `/previews/pr-<n>/`, updates sticky PR comment, and sets commit status. |
| `✅ Visual Review Approval` (`visual-approve.yml`)     | `pull_request_review` (`submitted`), `pull_request_target` (`labeled`, `unlabeled`), `issue_comment` | Never checks out PR code. Validates reviewer/commenter permission, `manifest.headSha`, and 0 interaction failures before applying `visual:approved` and flipping the commit status.               |
| `🧹 Cleanup PR Preview` (`visual-cleanup.yml`)         | `pull_request` (`closed`)                                                                            | Removes `/previews/pr-<n>/` from `gh-pages` and triggers a Pages redeploy.                                                                                                                        |

## Future Radix server migration boundary (`manifest.json` contract)

The visual review tooling lives in the private TypeScript workspace package `tools/visual-review` (`@equinor/fusion-components-visual-review`). Capture (`tools/visual-review/src/runner/run.ts`), behavioral checks (`tools/visual-review/src/runner/interactions.ts`), and the Lit 3 Review Cockpit (`tools/visual-review/src/cockpit/`, bundled with `esbuild` and dogfooding `@equinor/fusion-components-web`) are decoupled from git/GitHub Pages behind the storage adapter in `tools/visual-review/src/runner/storage.ts` and the versioned `manifest.json` (`schemaVersion: 1`) contract:

```json
{
  "schemaVersion": 1,
  "generatedAt": "2026-12-06T15:00:00.000Z",
  "repo": "equinor/fusion-components",
  "prNumber": 42,
  "headSha": "...",
  "baseSha": "...",
  "prPreviewBaseUrl": "..",
  "mainPreviewBaseUrl": "../../..",
  "summary": {
    "total": 22,
    "changed": 1,
    "added": 0,
    "removed": 0,
    "unchanged": 21,
    "interactionsPassed": 84,
    "interactionsFailed": 0
  },
  "entries": [
    {
      "slug": "button",
      "title": "Button & LinkButton",
      "route": "components/button",
      "group": "Form Controls",
      "interactions": [
        { "name": "button: click emits fusion-click event", "status": "passed", "durationMs": 42 }
      ],
      "snapshots": {
        "light": {
          "status": "changed",
          "diffRatio": 0.0124,
          "diffPixels": 8420,
          "totalPixels": 679000,
          "baseline": "...",
          "current": "...",
          "diff": "..."
        },
        "dark": {
          "status": "unchanged",
          "diffRatio": 0,
          "diffPixels": 0,
          "totalPixels": 679000,
          "baseline": "...",
          "current": "...",
          "diff": null
        }
      }
    }
  ]
}
```

When moving storage and approvals to a shared Equinor Radix review server, replace `LocalDirectoryStorage` in `tools/visual-review/src/runner/storage.ts` with an HTTP/Blob upload adapter that persists the same PNGs and `manifest.json` — the Playwright runner, interaction suite, and Lit Review Cockpit UI require zero rewrites.
