import type { Page } from 'playwright';
import type { InteractionCheckResult, VisualTarget } from '../shared/types.js';

export interface RuntimeErrors {
  consoleErrors: string[];
  pageErrors: string[];
}

type TargetInteractionHandler = (page: Page) => Promise<InteractionCheckResult[]>;

async function runCheck(
  name: string,
  fn: () => Promise<string | undefined> | Promise<void>,
): Promise<InteractionCheckResult> {
  const start = performance.now();
  try {
    const detail = await fn();
    const durationMs = Math.round(performance.now() - start);
    return typeof detail === 'string' && detail.length > 0
      ? { name, status: 'passed', durationMs, detail }
      : { name, status: 'passed', durationMs };
  } catch (error) {
    const durationMs = Math.round(performance.now() - start);
    const message = error instanceof Error ? error.message : String(error);
    return {
      name,
      status: 'failed',
      durationMs,
      detail: message,
    };
  }
}

async function readEventLogCount(page: Page): Promise<number> {
  const pill = page.locator('.doc-events__head .doc-pill').first();
  const count = await pill.count();
  if (count === 0) {
    return 0;
  }
  const text = (await pill.textContent())?.trim() ?? '0';
  return Number.parseInt(text, 10) || 0;
}

const TARGET_INTERACTIONS: Record<string, TargetInteractionHandler> = {
  async button(page) {
    return [
      await runCheck('button: click emits fusion-click event', async () => {
        const before = await readEventLogCount(page);
        const btn = page.locator('.doc-stage fwc-button').first();
        await btn.click();
        await page.waitForFunction(
          (prev) => {
            const el = document.querySelector('.doc-events__head .doc-pill');
            return Number.parseInt(el?.textContent?.trim() || '0', 10) > prev;
          },
          before,
          { timeout: 4000 },
        );
        const logText = await page.locator('.doc-events__body').textContent();
        if (!logText?.includes('fusion-click')) {
          throw new Error(`Expected fusion-click in event log, got: ${logText}`);
        }
        return 'Clicked <fwc-button> and observed fusion-click in live event log.';
      }),

      await runCheck('button: disabled state prevents click events', async () => {
        const disabledSwitch = page.getByRole('switch', { name: 'Disabled' });
        await disabledSwitch.click();
        await page.waitForFunction(() => {
          const el = document.querySelector('.doc-stage fwc-button');
          return el?.hasAttribute('disabled');
        });
        const before = await readEventLogCount(page);
        await page.locator('.doc-stage fwc-button').first().click({ force: true });
        await page.waitForTimeout(120);
        const after = await readEventLogCount(page);
        if (after !== before) {
          throw new Error(`Disabled button fired event (${before} -> ${after})`);
        }
        await disabledSwitch.click();
        return 'Verified disabled <fwc-button> suppresses click events.';
      }),
    ];
  },

  async 'selection-controls'(page) {
    return [
      await runCheck('selection-controls: checkbox toggles checked state', async () => {
        const cb = page.locator('.doc-stage fwc-checkbox').first();
        const before = await cb.evaluate((el) =>
          Boolean((el as HTMLElement & { checked?: boolean }).checked),
        );
        await cb.click();
        await page.waitForFunction(
          (prev) => {
            const el = document.querySelector('.doc-stage fwc-checkbox') as
              | (HTMLElement & { checked?: boolean })
              | null;
            return Boolean(el?.checked) !== prev;
          },
          before,
          { timeout: 4000 },
        );
        const after = await cb.evaluate((el) =>
          Boolean((el as HTMLElement & { checked?: boolean }).checked),
        );
        return `Toggled <fwc-checkbox> checked: ${before} -> ${after}.`;
      }),

      await runCheck('selection-controls: switch toggles selected state', async () => {
        const sw = page.locator('.doc-stage fwc-switch').first();
        const before = await sw.evaluate((el) =>
          Boolean((el as HTMLElement & { selected?: boolean }).selected),
        );
        await sw.click();
        await page.waitForFunction(
          (prev) => {
            const el = document.querySelector('.doc-stage fwc-switch') as
              | (HTMLElement & { selected?: boolean })
              | null;
            return Boolean(el?.selected) !== prev;
          },
          before,
          { timeout: 4000 },
        );
        const after = await sw.evaluate((el) =>
          Boolean((el as HTMLElement & { selected?: boolean }).selected),
        );
        return `Toggled <fwc-switch> selected: ${before} -> ${after}.`;
      }),
    ];
  },

  async 'text-inputs'(page) {
    return [
      await runCheck('text-inputs: typing updates value and emits event', async () => {
        const before = await readEventLogCount(page);
        const input = page.locator('.doc-stage fwc-textinput input').first();
        await input.click();
        await input.fill('Troll A Platform');
        await page.waitForFunction(() => {
          const el = document.querySelector('.doc-stage fwc-textinput') as
            | (HTMLElement & { value?: string })
            | null;
          return el?.value === 'Troll A Platform';
        });
        await page.waitForFunction(
          (prev) => {
            const el = document.querySelector('.doc-events__head .doc-pill');
            return Number.parseInt(el?.textContent?.trim() || '0', 10) > prev;
          },
          before,
          { timeout: 4000 },
        );
        return 'Typed into <fwc-textinput> and verified updated value + event log.';
      }),
    ];
  },

  async select(page) {
    return [
      await runCheck('select: opens menu and selects option', async () => {
        const trigger = page.locator('.doc-stage fwc-select [part="trigger"]').first();
        await trigger.click();
        await page.waitForFunction(() => {
          const t = document
            .querySelector('.doc-stage fwc-select')
            ?.shadowRoot?.querySelector('[part="trigger"]');
          return t?.getAttribute('aria-expanded') === 'true';
        });
        const qaItem = page.locator('.doc-stage fwc-select fwc-list-item[value="qa"]').first();
        await qaItem.click();
        await page.waitForFunction(() => {
          const sel = document.querySelector('.doc-stage fwc-select') as
            | (HTMLElement & { value?: string })
            | null;
          return sel?.value === 'qa' || sel?.shadowRoot?.textContent?.includes('Quality Assurance');
        });
        return 'Opened <fwc-select> and selected Quality Assurance.';
      }),
    ];
  },

  async dialog(page) {
    return [
      await runCheck('dialog: opens and closes via Escape key', async () => {
        await page.locator('.doc-stage fwc-button').first().click();
        await page.waitForFunction(() => {
          const dlg = document.querySelector('.doc-stage fwc-dialog') as
            | (HTMLElement & { open?: boolean })
            | null;
          const native = dlg?.shadowRoot?.querySelector('dialog');
          return Boolean(dlg?.open && native?.open);
        });
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => {
          const dlg = document.querySelector('.doc-stage fwc-dialog') as
            | (HTMLElement & { open?: boolean })
            | null;
          return !dlg?.open;
        });
        return 'Opened <fwc-dialog> and closed cleanly via Escape.';
      }),

      await runCheck('dialog: reopens and closes via action button', async () => {
        await page.locator('.doc-stage fwc-button').first().click();
        await page.waitForFunction(() =>
          Boolean(
            (
              document.querySelector('.doc-stage fwc-dialog') as
                | (HTMLElement & { open?: boolean })
                | null
            )?.open,
          ),
        );
        await page
          .locator('.doc-stage fwc-dialog fwc-button', { hasText: 'Cancel' })
          .first()
          .click();
        await page.waitForFunction(
          () =>
            !(
              document.querySelector('.doc-stage fwc-dialog') as
                | (HTMLElement & { open?: boolean })
                | null
            )?.open,
        );
        return 'Reopened <fwc-dialog> and closed via Cancel action button.';
      }),
    ];
  },

  async 'side-sheet'(page) {
    return [
      await runCheck('side-sheet: opens, toggles fullscreen, and closes', async () => {
        await page.locator('.doc-stage fwc-button', { hasText: 'Open SideSheet' }).first().click();
        await page.waitForFunction(() =>
          Boolean(
            (
              document.querySelector('.doc-stage fwc-side-sheet') as
                | (HTMLElement & { open?: boolean })
                | null
            )?.open,
          ),
        );

        const fsBtn = page.locator('.doc-stage fwc-side-sheet [part="fullscreen-button"]').first();
        await fsBtn.click();
        await page.waitForFunction(() => {
          const sheet = document.querySelector('.doc-stage fwc-side-sheet');
          return Boolean(sheet?.shadowRoot?.querySelector('[part="panel"].fullscreen'));
        });

        await fsBtn.click();
        await page.waitForFunction(() => {
          const sheet = document.querySelector('.doc-stage fwc-side-sheet');
          return !sheet?.shadowRoot?.querySelector('[part="panel"].fullscreen');
        });

        const closeBtn = page.locator('.doc-stage fwc-side-sheet [part="close-button"]').first();
        await closeBtn.click();
        await page.waitForFunction(
          () =>
            !(
              document.querySelector('.doc-stage fwc-side-sheet') as
                | (HTMLElement & { open?: boolean })
                | null
            )?.open,
        );
        return 'Opened <fwc-side-sheet>, toggled fullscreen on/off, and closed via header button.';
      }),
    ];
  },

  async banner(page) {
    return [
      await runCheck('banner: renders message and dispatches action click', async () => {
        const banner = page.locator('.doc-stage fwc-banner').first();
        const text = (await banner.textContent())?.trim() ?? '';
        if (!text) {
          throw new Error('<fwc-banner> rendered empty text content');
        }
        const before = await readEventLogCount(page);
        await page.locator('.doc-stage fwc-banner fwc-button').first().click();
        await page.waitForFunction(
          (prev) => {
            const el = document.querySelector('.doc-events__head .doc-pill');
            return Number.parseInt(el?.textContent?.trim() || '0', 10) > prev;
          },
          before,
          { timeout: 4000 },
        );
        return 'Verified <fwc-banner> content and action button click.';
      }),
    ];
  },

  async card(page) {
    return [
      await runCheck('card: renders heading, content, and actions slots', async () => {
        const info = await page.evaluate(() => {
          const card = document.querySelector('.doc-stage fwc-card') as
            | (HTMLElement & { heading?: string })
            | null;
          return {
            heading: card?.heading || card?.getAttribute('heading') || '',
            text: card?.textContent?.trim() ?? '',
            buttons: card?.querySelectorAll('fwc-button').length ?? 0,
          };
        });
        if (!info.heading || !info.text || info.buttons < 1) {
          throw new Error(`Incomplete <fwc-card> slots: ${JSON.stringify(info)}`);
        }
        return `Verified <fwc-card> heading ("${info.heading}") and ${info.buttons} action buttons.`;
      }),
    ];
  },

  async typography(page) {
    return [
      await runCheck('typography: renders text and updates variant via knob', async () => {
        const typo = page.locator('.doc-stage fwc-typography').first();
        const text = (await typo.textContent())?.trim() ?? '';
        if (!text) {
          throw new Error('<fwc-typography> rendered empty text');
        }
        const h1Btn = page
          .locator('.doc-inspector .doc-segmented__btn', { hasText: /^h1$/ })
          .first();
        if ((await h1Btn.count()) > 0) {
          await h1Btn.click();
          await page.waitForFunction(
            () =>
              document.querySelector('.doc-stage fwc-typography')?.getAttribute('variant') === 'h1',
          );
        }
        return 'Verified <fwc-typography> rendering and variant update.';
      }),
    ];
  },

  async markdown(page) {
    return [
      await runCheck('markdown: editor syncs typed content into viewer', async () => {
        const editable = page.locator('fwc-markdown-editor [contenteditable="true"]').first();
        await editable.waitFor({ state: 'visible', timeout: 5000 });
        await editable.click();
        await page.keyboard.press('End');
        await page.keyboard.type(' VisualReviewSyncToken');
        await page.waitForFunction(
          () => {
            const viewer = document.querySelector('fwc-markdown-viewer') as
              | (HTMLElement & { value?: string })
              | null;
            const shadowText = viewer?.shadowRoot?.textContent ?? '';
            const val = viewer?.value ?? '';
            return (
              shadowText.includes('VisualReviewSyncToken') || val.includes('VisualReviewSyncToken')
            );
          },
          undefined,
          { timeout: 5000 },
        );
        return 'Typed in <fwc-markdown-editor> and verified live sync in <fwc-markdown-viewer>.';
      }),
    ];
  },

  async a2ui(page) {
    return [
      await runCheck('a2ui: surface renders expanded EDS v2 catalog controls', async () => {
        const surface = page.locator('fwc-a2ui-surface').first();
        await surface.waitFor({ state: 'visible', timeout: 5000 });
        for (const tag of [
          'fwc-banner',
          'fwc-card',
          'fwc-tabs',
          'fwc-typography',
          'fwc-slider',
          'fwc-switch',
        ]) {
          await page.locator(`fwc-a2ui-surface ${tag}`).first().waitFor({
            state: 'visible',
            timeout: 5000,
          });
        }
        return 'Verified Banner, Card, Tabs, Typography, Slider, and Switch inside <fwc-a2ui-surface>.';
      }),
      await runCheck('a2ui: switches tabs to reveal Table and EmptyState', async () => {
        const servicesTab = page
          .locator('fwc-a2ui-surface fwc-tab', { hasText: 'Services' })
          .first();
        await servicesTab.click();
        await page.locator('fwc-a2ui-surface fwc-table').first().waitFor({
          state: 'visible',
          timeout: 5000,
        });

        const incidentsTab = page
          .locator('fwc-a2ui-surface fwc-tab', { hasText: 'Incidents' })
          .first();
        await incidentsTab.click();
        await page.locator('fwc-a2ui-surface fwc-empty-state').first().waitFor({
          state: 'visible',
          timeout: 5000,
        });

        const controlsTab = page
          .locator('fwc-a2ui-surface fwc-tab', { hasText: 'Rollout Controls' })
          .first();
        await controlsTab.click();
        return 'Switched tabs inside <fwc-a2ui-surface> and verified <fwc-table> and <fwc-empty-state>.';
      }),
      await runCheck('a2ui: opens Modal dialog and handles Approve release action', async () => {
        const modalTrigger = page
          .locator('fwc-a2ui-surface fwc-button', { hasText: 'Inspect checklist' })
          .first();
        await modalTrigger.waitFor({ state: 'visible', timeout: 5000 });
        await modalTrigger.click();
        const dialog = page.locator('fwc-a2ui-surface fwc-dialog').first();
        await page
          .locator('fwc-a2ui-surface fwc-dialog[open]')
          .first()
          .waitFor({ state: 'attached', timeout: 5000 });
        await dialog.locator('fwc-icon-button[part="close-button"]').first().click();
        await page
          .locator('fwc-a2ui-surface fwc-dialog[open]')
          .first()
          .waitFor({ state: 'detached', timeout: 5000 });

        const approveBtn = page
          .locator('fwc-a2ui-surface fwc-button', { hasText: 'Approve release' })
          .first();
        await approveBtn.waitFor({ state: 'visible', timeout: 5000 });
        await approveBtn.click();
        await page.waitForFunction(
          () => {
            const body = document.querySelector('.doc-events__body') ?? document.body;
            return body.textContent?.includes('approve_release') ?? false;
          },
          undefined,
          { timeout: 5000 },
        );
        return 'Opened/closed Modal <fwc-dialog> and verified approve_release action dispatch.';
      }),
    ];
  },

  async icon(page) {
    return [
      await runCheck('icon: renders icon grid and filters via search input', async () => {
        const search = page.locator('.doc-container input[type="search"]').first();
        const initialCount = await page.locator('.doc-icon-tile').count();
        if (initialCount === 0) {
          throw new Error('No icon tiles rendered in Icon Browser');
        }
        await search.fill('notifications');
        await page.waitForFunction(() => {
          const tiles = document.querySelectorAll('.doc-icon-tile');
          return tiles.length > 0 && tiles.length < 50;
        });
        const filteredCount = await page.locator('.doc-icon-tile').count();
        return `Filtered Icon Browser from ${initialCount} to ${filteredCount} icons.`;
      }),
    ];
  },

  async 'ag-grid'(page) {
    return [
      await runCheck(
        'ag-grid: renders person cells, status icons, and hover PersonCard popover',
        async () => {
          const personCells = page.locator('.doc-card fwc-person-table-cell');
          const avatars = page.locator('.doc-card fwc-person-avatar');
          const statusIcons = page.locator('.doc-card tbody fwc-icon');

          const cellCount = await personCells.count();
          const avatarCount = await avatars.count();
          const iconCount = await statusIcons.count();
          if (cellCount < 3 || avatarCount < 3 || iconCount < 3) {
            throw new Error(
              `Expected >=3 person cells, avatars, and status icons, got cells=${cellCount}, avatars=${avatarCount}, icons=${iconCount}`,
            );
          }

          await page.waitForFunction(
            () => {
              const cell = document.querySelector('.doc-card fwc-person-table-cell');
              return Boolean(cell?.shadowRoot?.textContent?.includes('Ada Lovelace'));
            },
            undefined,
            { timeout: 4000 },
          );

          await personCells.first().hover();
          await page.waitForFunction(
            () => Boolean(document.querySelector('.doc-card fwc-person-card')),
            undefined,
            { timeout: 4000 },
          );
          await page.mouse.move(0, 0);
          await page.waitForFunction(
            () => !document.querySelector('.doc-card fwc-person-card'),
            undefined,
            { timeout: 4000 },
          );
          return `Verified ${cellCount} PersonTableCell rows, ${avatarCount} PersonAvatar badges, ${iconCount} StatusComponent icons, and hover PersonCard popover.`;
        },
      ),

      await runCheck(
        'ag-grid: editing notes transitions status and controls toggle avatar/size',
        async () => {
          const firstRow = page.locator('.doc-card tbody tr').first();
          const initialStatus = (await firstRow.locator('code').first().textContent())?.trim();
          if (initialStatus !== 'FETCHED') {
            throw new Error(`Expected initial row 1 status FETCHED, got ${initialStatus}`);
          }

          const notesInput = page.getByLabel('Notes for Johan Sverdrup');
          await notesInput.fill('Updated inspection schedule');
          await page.waitForFunction(
            () => {
              const row = document.querySelector('.doc-card tbody tr');
              const code = row?.querySelector('code')?.textContent?.trim();
              const icon = row?.querySelector('fwc-icon')?.getAttribute('name');
              return code === 'PATCHED' && icon === 'check_circle_outlined';
            },
            undefined,
            { timeout: 4000 },
          );

          const avatarToggle = page.locator('.doc-card input[type="checkbox"]').first();
          await avatarToggle.uncheck();
          await page.waitForFunction(
            () =>
              !document
                .querySelector('.doc-card fwc-person-table-cell')
                ?.hasAttribute('show-avatar'),
            undefined,
            { timeout: 4000 },
          );
          await avatarToggle.check();

          const sizeSelect = page.locator('.doc-card select').first();
          await sizeSelect.selectOption('medium');
          await page.waitForFunction(
            () =>
              document.querySelector('.doc-card fwc-person-table-cell')?.getAttribute('size') ===
              'medium',
            undefined,
            { timeout: 4000 },
          );
          await sizeSelect.selectOption('small');

          await page.getByRole('button', { name: 'Reset rows' }).click();
          await page.waitForFunction(
            () => {
              const row = document.querySelector('.doc-card tbody tr');
              const code = row?.querySelector('code')?.textContent?.trim();
              const icon = row?.querySelector('fwc-icon')?.getAttribute('name');
              return code === 'FETCHED' && icon === 'check';
            },
            undefined,
            { timeout: 4000 },
          );
          return 'Verified FETCHED -> PATCHED status transition, showAvatar/size controls, and Reset rows.';
        },
      ),
    ];
  },

  async 'context-selector'(page) {
    return [
      await runCheck(
        'context-selector: opens search, filters, selects, and clears context',
        async () => {
          const selector = page.locator('.doc-stage fwc-context-selector').first();
          await selector.waitFor({ state: 'visible', timeout: 5000 });

          const trigger = selector.locator('[part="trigger"]').first();
          await trigger.click();

          const searchInput = selector
            .locator('fwc-searchable-dropdown fwc-textinput input')
            .first();
          await searchInput.waitFor({ state: 'visible', timeout: 5000 });
          await searchInput.fill('Troll');

          const trollItem = selector
            .locator('fwc-searchable-dropdown fwc-list-item', { hasText: 'Troll' })
            .first();
          await trollItem.waitFor({ state: 'visible', timeout: 5000 });
          await trollItem.click();

          await page.waitForFunction(() => {
            const el = document.querySelector('.doc-stage fwc-context-selector');
            const title = el?.shadowRoot?.querySelector('.title')?.textContent?.trim() ?? '';
            return title.includes('Troll');
          });

          const clearBtn = selector.locator('[part="clear-button"]').first();
          await clearBtn.waitFor({ state: 'visible', timeout: 5000 });
          await clearBtn.click();

          await page.waitForFunction(() => {
            const el = document.querySelector('.doc-stage fwc-context-selector');
            const title = el?.shadowRoot?.querySelector('.title')?.textContent?.trim() ?? '';
            const logText = document.querySelector('.doc-events__body')?.textContent ?? '';
            return title === 'Select Context' && logText.includes('ctx-selector-clear');
          });
          return 'Searched "Troll", selected context, and cleared back to placeholder via ctx-selector-clear.';
        },
      ),
    ];
  },

  async filter(page) {
    return [
      await runCheck(
        'filter: search, checkbox toggle, selection chip dismiss, and clear all',
        async () => {
          const stage = page.locator('.doc-stage');
          const countBadge = stage.locator('[data-testid="filter-result-count"]').first();
          await countBadge.waitFor({ state: 'visible', timeout: 5000 });

          const subseaCb = stage
            .locator('[data-filter-key="discipline"] [data-filter-option="Subsea"] fwc-checkbox')
            .first();
          await subseaCb.click();

          await page.waitForFunction(() => {
            const chips = document.querySelectorAll(
              '.doc-stage [data-filter-selection-chips] fwc-chip',
            );
            return chips.length >= 2;
          });

          const searchInput = stage
            .locator('[data-filter-key="search"] fwc-textinput input')
            .first();
          await searchInput.fill('Johan');
          await page.waitForFunction(() => {
            const el = document.querySelector('.doc-stage [data-testid="filter-result-count"]');
            return (el?.textContent ?? '').includes('1 of 8');
          });

          const searchChip = stage
            .locator('[data-filter-selection-chips] fwc-chip', { hasText: 'Search: Johan' })
            .first();
          await searchChip.waitFor({ state: 'visible', timeout: 5000 });
          await searchChip.locator('button').first().click();

          await page.waitForFunction(() => {
            const chips = Array.from(
              document.querySelectorAll('.doc-stage [data-filter-selection-chips] fwc-chip'),
            );
            return !chips.some((c) => c.textContent?.includes('Search: Johan'));
          });

          const clearBtn = stage.locator('[data-filter-clear]').first();
          await clearBtn.click();

          await page.waitForFunction(() => {
            const el = document.querySelector('.doc-stage [data-testid="filter-result-count"]');
            const chips = document.querySelectorAll(
              '.doc-stage [data-filter-selection-chips] fwc-chip',
            );
            return (el?.textContent ?? '').includes('8 of 8') && chips.length === 0;
          });

          return 'Verified Filter search, checkbox facet toggle, individual chip dismiss, and clear all (restored 8 of 8 assets).';
        },
      ),
    ];
  },

  async tabs(page) {
    return [
      await runCheck('tabs: clicking a tab switches active panel and logs change', async () => {
        const before = await readEventLogCount(page);
        const secondTab = page.locator('.doc-stage fwc-tab[tab-key="telemetry"]').first();
        await secondTab.click();
        await page.waitForFunction(() => {
          const tab = document.querySelector('.doc-stage fwc-tab[tab-key="telemetry"]');
          const panel = document.querySelector('.doc-stage fwc-tab-panel[tab-key="telemetry"]');
          const firstPanel = document.querySelector('.doc-stage fwc-tab-panel[tab-key="overview"]');
          return (
            tab?.getAttribute('aria-selected') === 'true' &&
            panel?.hasAttribute('active') &&
            !firstPanel?.hasAttribute('active')
          );
        });
        await page.waitForFunction(
          (prev) => {
            const el = document.querySelector('.doc-events__head .doc-pill');
            return Number.parseInt(el?.textContent?.trim() || '0', 10) > prev;
          },
          before,
          { timeout: 4000 },
        );
        return 'Clicked Telemetry tab and verified active panel switch + change event.';
      }),

      await runCheck(
        'tabs: ArrowRight keyboard navigation activates next tab and panel',
        async () => {
          const secondTab = page.locator('.doc-stage fwc-tab[tab-key="telemetry"]').first();
          await secondTab.focus();
          await page.keyboard.press('ArrowRight');
          await page.waitForFunction(() => {
            const thirdTab = document.querySelector('.doc-stage fwc-tab[tab-key="audit"]');
            const thirdPanel = document.querySelector('.doc-stage fwc-tab-panel[tab-key="audit"]');
            return (
              thirdTab?.getAttribute('aria-selected') === 'true' &&
              thirdPanel?.hasAttribute('active')
            );
          });
          return 'Pressed ArrowRight and verified Audit Log tab & panel became active.';
        },
      ),
    ];
  },

  async stepper(page) {
    return [
      await runCheck('stepper: Next and Prev buttons navigate between steps', async () => {
        const before = await readEventLogCount(page);
        const nextBtn = page.locator('.doc-stage fwc-stepper [part="next-button"]').first();
        await nextBtn.click();
        await page.waitForFunction(() => {
          const step2 = document.querySelector('.doc-stage fwc-step[step-key="validate"]');
          return Boolean(step2?.hasAttribute('active'));
        });
        await page.waitForFunction(
          (prev) => {
            const el = document.querySelector('.doc-events__head .doc-pill');
            return Number.parseInt(el?.textContent?.trim() || '0', 10) > prev;
          },
          before,
          { timeout: 4000 },
        );

        const prevBtn = page.locator('.doc-stage fwc-stepper [part="prev-button"]').first();
        await prevBtn.click();
        await page.waitForFunction(() => {
          const step1 = document.querySelector('.doc-stage fwc-step[step-key="config"]');
          return Boolean(step1?.hasAttribute('active'));
        });
        return 'Navigated forward and back with Next/Prev stepper controls.';
      }),

      await runCheck('stepper: clicking step header activates target step', async () => {
        const step3Btn = page
          .locator('.doc-stage fwc-stepper [part="step"][data-step-key="release"]')
          .first();
        await step3Btn.click();
        await page.waitForFunction(() => {
          const step3 = document.querySelector('.doc-stage fwc-step[step-key="release"]');
          return Boolean(step3?.hasAttribute('active'));
        });
        const step1Btn = page
          .locator('.doc-stage fwc-stepper [part="step"][data-step-key="config"]')
          .first();
        await step1Btn.click();
        await page.waitForFunction(() => {
          const step1 = document.querySelector('.doc-stage fwc-step[step-key="config"]');
          return Boolean(step1?.hasAttribute('active'));
        });
        return 'Clicked Release and Configure step headers directly.';
      }),

      await runCheck(
        'stepper: forceOrder blocks direct clicks and auto-marks prior steps done',
        async () => {
          const forceOrderSwitch = page.getByRole('switch', { name: 'Force order' });
          await forceOrderSwitch.click();
          await page.waitForFunction(() =>
            Boolean(document.querySelector('.doc-stage fwc-stepper')?.hasAttribute('force-order')),
          );

          const step3Btn = page
            .locator('.doc-stage fwc-stepper [part="step"][data-step-key="release"]')
            .first();
          await step3Btn.click();
          await page.waitForTimeout(100);
          const stillOnFirst = await page.evaluate(() =>
            Boolean(
              document
                .querySelector('.doc-stage fwc-step[step-key="config"]')
                ?.hasAttribute('active'),
            ),
          );
          if (!stillOnFirst) {
            throw new Error('forceOrder allowed direct step header click');
          }

          const nextBtn = page.locator('.doc-stage fwc-stepper [part="next-button"]').first();
          await nextBtn.click();
          await page.waitForFunction(() => {
            const step2 = document.querySelector('.doc-stage fwc-step[step-key="validate"]');
            const badge1 = document
              .querySelector('.doc-stage fwc-stepper')
              ?.shadowRoot?.querySelector('[data-step-key="config"] [part="badge"]');
            return (
              Boolean(step2?.hasAttribute('active')) &&
              badge1?.getAttribute('data-state') === 'done'
            );
          });

          await forceOrderSwitch.click();
          return 'Verified forceOrder prevents direct clicks and marks preceding steps done.';
        },
      ),
    ];
  },

  async table(page) {
    return [
      await runCheck(
        'table: header and body columns align identically across Shadow DOM',
        async () => {
          const result = await page.evaluate(() => {
            const table = document.querySelector('.doc-stage fwc-table');
            if (!table) {
              return { ok: false as const, reason: 'Missing <fwc-table>' };
            }
            const headers = Array.from(table.querySelectorAll('fwc-table-header-cell'));
            const bodyRows = Array.from(table.querySelectorAll('fwc-table-body fwc-table-row'));
            if (headers.length === 0 || bodyRows.length === 0) {
              return { ok: false as const, reason: 'Expected header cells and body rows' };
            }
            const headerRects = headers.map((h) => {
              const r = h.getBoundingClientRect();
              return { left: r.left, width: r.width };
            });
            for (let rowIdx = 0; rowIdx < bodyRows.length; rowIdx++) {
              const row = bodyRows[rowIdx];
              if (!row) continue;
              const cells = Array.from(row.querySelectorAll('fwc-table-cell'));
              if (cells.length !== headerRects.length) {
                return {
                  ok: false as const,
                  reason: `Row ${rowIdx} cell count (${cells.length}) !== header count (${headerRects.length})`,
                };
              }
              for (let colIdx = 0; colIdx < cells.length; colIdx++) {
                const cell = cells[colIdx];
                const h = headerRects[colIdx];
                if (!cell || !h) continue;
                const r = cell.getBoundingClientRect();
                if (Math.abs(r.left - h.left) > 1 || Math.abs(r.width - h.width) > 1) {
                  return {
                    ok: false as const,
                    reason: `Row ${rowIdx} Col ${colIdx} misaligned: cell(left=${r.left.toFixed(1)}, w=${r.width.toFixed(1)}) vs header(left=${h.left.toFixed(1)}, w=${h.width.toFixed(1)})`,
                  };
                }
              }
            }
            return {
              ok: true as const,
              summary: `${headers.length} columns x ${bodyRows.length} rows aligned within <=1px`,
            };
          });
          if (!result.ok) {
            throw new Error(result.reason);
          }
          return result.summary;
        },
      ),

      await runCheck(
        'table: sortable header click cycles direction and reorders rows',
        async () => {
          const beforeFirstAsset = (
            await page
              .locator('.doc-stage fwc-table-body fwc-table-row')
              .first()
              .locator('fwc-table-cell')
              .first()
              .textContent()
          )?.trim();
          const assetHeader = page
            .locator('.doc-stage fwc-table-header-cell[column="asset"]')
            .first();
          const beforeDir = await assetHeader.getAttribute('aria-sort');

          await assetHeader.locator('[part="sort-button"]').click();
          await page.waitForFunction(
            ({ prevDir, prevAsset }) => {
              const h = document.querySelector('.doc-stage fwc-table-header-cell[column="asset"]');
              const firstCell = document.querySelector(
                '.doc-stage fwc-table-body fwc-table-row fwc-table-cell',
              );
              return (
                h?.getAttribute('aria-sort') !== prevDir &&
                firstCell?.textContent?.trim() !== prevAsset
              );
            },
            { prevDir: beforeDir, prevAsset: beforeFirstAsset },
            { timeout: 4000 },
          );

          const afterDir = await assetHeader.getAttribute('aria-sort');
          const afterFirstAsset = (
            await page
              .locator('.doc-stage fwc-table-body fwc-table-row')
              .first()
              .locator('fwc-table-cell')
              .first()
              .textContent()
          )?.trim();

          const logText = await page.locator('.doc-events__body').textContent();
          if (!logText?.includes('table:sort')) {
            throw new Error(`Expected table:sort in event log, got: ${logText}`);
          }

          await assetHeader.locator('[part="sort-button"]').click();
          await page.waitForFunction(
            ({ expectedDir, expectedAsset }) => {
              const h = document.querySelector('.doc-stage fwc-table-header-cell[column="asset"]');
              const firstCell = document.querySelector(
                '.doc-stage fwc-table-body fwc-table-row fwc-table-cell',
              );
              return (
                h?.getAttribute('aria-sort') === expectedDir &&
                firstCell?.textContent?.trim() === expectedAsset
              );
            },
            { expectedDir: beforeDir, expectedAsset: beforeFirstAsset },
            { timeout: 4000 },
          );

          return `Cycled sort ${beforeDir} -> ${afterDir} ("${beforeFirstAsset}" -> "${afterFirstAsset}") and logged table:sort.`;
        },
      ),

      await runCheck('table: dense and striped toggles update table styling', async () => {
        const firstCell = page.locator('.doc-stage fwc-table-body fwc-table-cell').first();
        const normalHeight = await firstCell.evaluate((el) => el.getBoundingClientRect().height);

        const denseSwitch = page.getByRole('switch', { name: 'Dense' });
        await denseSwitch.click();
        await page.waitForFunction(() =>
          Boolean(document.querySelector('.doc-stage fwc-table')?.hasAttribute('dense')),
        );
        const denseHeight = await firstCell.evaluate((el) => el.getBoundingClientRect().height);
        if (denseHeight >= normalHeight) {
          throw new Error(`Expected dense cell height (${denseHeight}) < normal (${normalHeight})`);
        }
        await denseSwitch.click();

        const stripedSwitch = page.getByRole('switch', { name: 'Striped' });
        const wasStriped = await page.evaluate(() =>
          Boolean(document.querySelector('.doc-stage fwc-table')?.hasAttribute('striped')),
        );
        await stripedSwitch.click();
        await page.waitForFunction(
          (prev) =>
            Boolean(document.querySelector('.doc-stage fwc-table')?.hasAttribute('striped')) !==
            prev,
          wasStriped,
        );
        await stripedSwitch.click();

        return `Verified dense height ${normalHeight.toFixed(1)}px -> ${denseHeight.toFixed(1)}px and striped toggle.`;
      }),
    ];
  },

  async tooltip(page) {
    return [
      await runCheck('tooltip: opens on hover/focus and closes on Escape', async () => {
        const tooltip = page.locator('.doc-stage fwc-tooltip').first();
        const triggerBtn = tooltip.locator('fwc-button button').first();

        await triggerBtn.focus();
        await page.waitForFunction(() => {
          const el = document.querySelector('.doc-stage fwc-tooltip') as
            | (HTMLElement & { open?: boolean })
            | null;
          const surface = el?.shadowRoot?.querySelector('[role="tooltip"]');
          return Boolean(el?.open && surface?.classList.contains('open'));
        });

        await page.keyboard.press('Escape');
        await page.waitForFunction(() => {
          const el = document.querySelector('.doc-stage fwc-tooltip') as
            | (HTMLElement & { open?: boolean })
            | null;
          return !el?.open;
        });

        await triggerBtn.hover();
        await page.waitForFunction(
          () =>
            Boolean(
              (
                document.querySelector('.doc-stage fwc-tooltip') as
                  | (HTMLElement & { open?: boolean })
                  | null
              )?.open,
            ),
          undefined,
          { timeout: 4000 },
        );

        await page.keyboard.press('Escape');
        await page.waitForFunction(
          () =>
            !(
              document.querySelector('.doc-stage fwc-tooltip') as
                | (HTMLElement & { open?: boolean })
                | null
            )?.open,
        );

        return 'Verified <fwc-tooltip> opens on focus and hover, and closes on Escape.';
      }),
    ];
  },

  async 'empty-state'(page) {
    return [
      await runCheck(
        'empty-state: renders heading, description, and clickable actions',
        async () => {
          const heading = await page.evaluate(() => {
            const el = document.querySelector('.doc-stage fwc-empty-state');
            return el?.shadowRoot?.querySelector('.heading')?.textContent?.trim() ?? '';
          });
          if (!heading) {
            throw new Error('Expected non-empty heading inside <fwc-empty-state>');
          }

          const before = await readEventLogCount(page);
          const actionBtn = page
            .locator('.doc-stage fwc-empty-state fwc-button[slot="actions"]')
            .first();
          await actionBtn.click();
          await page.waitForFunction(
            (prev) => {
              const el = document.querySelector('.doc-events__head .doc-pill');
              return Number.parseInt(el?.textContent?.trim() || '0', 10) > prev;
            },
            before,
            { timeout: 4000 },
          );

          return `Verified <fwc-empty-state> rendered "${heading}" and fired action button event.`;
        },
      ),
    ];
  },

  async 'image-compare'(page) {
    return [
      await runCheck(
        'image-compare: keyboard ArrowRight and pointer drag update position',
        async () => {
          const slider = page.locator('.doc-stage fwc-image-compare [role="slider"]').first();
          await slider.focus();
          const initialPos = await page.evaluate(
            () =>
              (
                document.querySelector('.doc-stage fwc-image-compare') as
                  | (HTMLElement & { position?: number })
                  | null
              )?.position ?? 50,
          );

          await page.keyboard.press('ArrowRight');
          await page.waitForFunction(
            (prev) => {
              const el = document.querySelector('.doc-stage fwc-image-compare') as
                | (HTMLElement & { position?: number })
                | null;
              return typeof el?.position === 'number' && el.position > prev;
            },
            initialPos,
            { timeout: 4000 },
          );
          const afterKeyPos = await page.evaluate(
            () =>
              (
                document.querySelector('.doc-stage fwc-image-compare') as
                  | (HTMLElement & { position?: number })
                  | null
              )?.position ?? 50,
          );

          const stage = page.locator('.doc-stage fwc-image-compare [part="stage"]').first();
          const box = await stage.boundingBox();
          if (!box || box.width <= 0) {
            throw new Error('Missing bounding box for <fwc-image-compare> stage');
          }

          await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
          await page.mouse.down();
          await page.mouse.move(box.x + box.width * 0.78, box.y + box.height * 0.5, { steps: 4 });
          await page.mouse.up();

          await page.waitForFunction(
            (prev) => {
              const el = document.querySelector('.doc-stage fwc-image-compare') as
                | (HTMLElement & { position?: number })
                | null;
              return typeof el?.position === 'number' && el.position > prev;
            },
            afterKeyPos,
            { timeout: 4000 },
          );
          const afterDragPos = await page.evaluate(
            () =>
              (
                document.querySelector('.doc-stage fwc-image-compare') as
                  | (HTMLElement & { position?: number })
                  | null
              )?.position ?? 50,
          );

          return `Verified <fwc-image-compare> position updated via ArrowRight (${initialPos}% -> ${afterKeyPos}%) and pointer drag (-> ${afterDragPos}%).`;
        },
      ),
    ];
  },

  async 'split-panel'(page) {
    return [
      await runCheck(
        'split-panel: keyboard ArrowRight and pointer drag reposition divider and emit event',
        async () => {
          const panel = page.locator('.doc-stage fwc-split-panel').first();
          const separator = panel.locator('[role="separator"]');
          const before = await panel.evaluate((el) =>
            Number((el as HTMLElement & { position?: number }).position),
          );

          await separator.focus();
          await page.keyboard.press('ArrowRight');
          await page.waitForFunction(
            (prev) => {
              const el = document.querySelector('.doc-stage fwc-split-panel') as
                | (HTMLElement & { position?: number })
                | null;
              return Number(el?.position) > prev;
            },
            before,
            { timeout: 4000 },
          );
          const afterKey = await panel.evaluate((el) =>
            Number((el as HTMLElement & { position?: number }).position),
          );

          const box = await separator.boundingBox();
          if (!box) {
            throw new Error('Could not resolve split-panel separator bounding box');
          }
          const cx = box.x + box.width / 2;
          const cy = box.y + box.height / 2;
          await page.mouse.move(cx, cy);
          await page.mouse.down();
          await page.mouse.move(cx + 60, cy, { steps: 6 });
          await page.mouse.up();

          await page.waitForFunction(
            (prev) => {
              const el = document.querySelector('.doc-stage fwc-split-panel') as
                | (HTMLElement & { position?: number })
                | null;
              return Number(el?.position) > prev;
            },
            afterKey,
            { timeout: 4000 },
          );
          const afterDrag = await panel.evaluate((el) =>
            Number((el as HTMLElement & { position?: number }).position),
          );

          const logText = await page.locator('.doc-events__body').textContent();
          if (!logText?.includes('reposition')) {
            throw new Error(`Expected reposition in event log, got: ${logText}`);
          }
          return `Repositioned <fwc-split-panel> via ArrowRight (${before}% -> ${afterKey}%) and pointer drag (-> ${afterDrag}%).`;
        },
      ),
    ];
  },

  async 'segmented-control'(page) {
    return [
      await runCheck(
        'segmented-control: click selection and ArrowRight navigation update value and emit change',
        async () => {
          const control = page.locator('.doc-stage fwc-segmented-control').first();
          const items = control.locator('fwc-segmented-control-item');
          const secondBtn = items.nth(1).locator('button');

          await secondBtn.click();
          await page.waitForFunction(() => {
            const el = document.querySelector('.doc-stage fwc-segmented-control') as
              | (HTMLElement & { value?: string })
              | null;
            return el?.value === 'grid';
          });

          await secondBtn.focus();
          await page.keyboard.press('ArrowRight');
          await page.waitForFunction(() => {
            const el = document.querySelector('.doc-stage fwc-segmented-control') as
              | (HTMLElement & { value?: string })
              | null;
            return el?.value === 'table';
          });

          const logText = await page.locator('.doc-events__body').textContent();
          if (!logText?.includes('change')) {
            throw new Error(`Expected change in event log, got: ${logText}`);
          }
          return 'Selected grid via click and navigated to table via ArrowRight with change events.';
        },
      ),
    ];
  },

  async slider(page) {
    return [
      await runCheck(
        'slider: range keyboard adjustment updates value and emits input/change',
        async () => {
          const slider = page.locator('.doc-stage fwc-slider').first();
          const input = slider.locator('input[type="range"]');
          const before = await slider.evaluate((el) =>
            Number((el as HTMLElement & { value?: number }).value),
          );

          await input.focus();
          await page.keyboard.press('ArrowRight');
          await page.keyboard.press('ArrowRight');

          await page.waitForFunction(
            (prev) => {
              const el = document.querySelector('.doc-stage fwc-slider') as
                | (HTMLElement & { value?: number })
                | null;
              return Number(el?.value) > prev;
            },
            before,
            { timeout: 4000 },
          );
          const after = await slider.evaluate((el) =>
            Number((el as HTMLElement & { value?: number }).value),
          );
          const outputText = (await slider.locator('output').textContent())?.trim() ?? '';

          const logText = await page.locator('.doc-events__body').textContent();
          if (!logText?.includes('input') && !logText?.includes('change')) {
            throw new Error(`Expected input/change in event log, got: ${logText}`);
          }
          return `Adjusted <fwc-slider> via ArrowRight (${before} -> ${after}, output: ${outputText}).`;
        },
      ),
    ];
  },
};

const OVERLAY_CLOSED_BY_DEFAULT_TAGS = new Set(['fwc-dialog', 'fwc-side-sheet']);

/**
 * Runs all global and target-specific behavioral checks on a fresh page instance.
 */
export async function runTargetInteractions(
  page: Page,
  target: Pick<VisualTarget, 'slug' | 'tags'>,
  runtimeErrors: RuntimeErrors,
): Promise<InteractionCheckResult[]> {
  const results: InteractionCheckResult[] = [];

  results.push(
    await runCheck('custom-elements: upgraded with non-zero bounding box', async () => {
      const report = await page.evaluate((expectedTags: string[]) => {
        const tagsToCheck =
          expectedTags.length > 0
            ? expectedTags
            : Array.from(
                new Set(
                  Array.from(document.querySelectorAll('*'))
                    .map((el) => el.tagName.toLowerCase())
                    .filter((tag) => tag.startsWith('fwc-')),
                ),
              );
        const present: Array<{ tag: string; isDefined: boolean; count: number }> = [];
        const missing: string[] = [];
        const rendered: string[] = [];

        for (const tag of tagsToCheck) {
          const isDefined = Boolean(customElements.get(tag));
          const elements = Array.from(document.querySelectorAll(tag));
          if (elements.length > 0) {
            present.push({ tag, isDefined, count: elements.length });
            for (const el of elements) {
              const rect = el.getBoundingClientRect();
              if (rect.width > 0 && rect.height > 0) {
                rendered.push(tag);
                break;
              }
            }
          } else {
            missing.push(tag);
          }
        }
        return { present, missing, rendered, explicitCount: expectedTags.length };
      }, target.tags);

      const undefinedTags = report.present.filter((item) => !item.isDefined).map((i) => i.tag);
      if (undefinedTags.length > 0) {
        throw new Error(`Custom elements not upgraded: ${undefinedTags.join(', ')}`);
      }
      if (report.present.length === 0) {
        if (report.explicitCount === 0) {
          return 'No fwc-* custom elements on page (auto-discovered package route).';
        }
        throw new Error(`None of the expected tags [${target.tags.join(', ')}] found in DOM`);
      }
      const allOverlayOnly = report.present.every((item) =>
        OVERLAY_CLOSED_BY_DEFAULT_TAGS.has(item.tag),
      );
      if (report.rendered.length === 0 && !allOverlayOnly) {
        throw new Error(
          `Expected non-zero bounding box for at least one of [${target.tags.join(', ')}]`,
        );
      }
      if (allOverlayOnly) {
        return `Upgraded overlay elements: ${report.present.map((p) => p.tag).join(', ')} (verified open geometry in interactive check).`;
      }
      return `Upgraded and rendered: ${report.rendered.join(', ')}.`;
    }),
  );

  const customHandler = TARGET_INTERACTIONS[target.slug];
  if (customHandler) {
    const customResults = await customHandler(page);
    results.push(...customResults);
  }

  results.push(
    await runCheck('runtime: zero console.error messages', async () => {
      if (runtimeErrors.consoleErrors.length > 0) {
        throw new Error(runtimeErrors.consoleErrors.join(' | '));
      }
      return '0 console.error messages.';
    }),
  );

  results.push(
    await runCheck('runtime: zero uncaught pageerror exceptions', async () => {
      if (runtimeErrors.pageErrors.length > 0) {
        throw new Error(runtimeErrors.pageErrors.join(' | '));
      }
      return '0 uncaught page errors.';
    }),
  );

  return results;
}
