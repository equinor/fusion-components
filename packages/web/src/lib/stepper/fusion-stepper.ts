import { css, html, LitElement, nothing, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { defineFusionIcon } from '../icon/fusion-icon.js';
import { defineFusionStep, FUSION_STEP_TAG, type FusionStep } from './fusion-step.js';

export const FUSION_STEPPER_TAG = 'fwc-stepper';

export interface StepKey {
  key: string;
  position: number;
  disabled: boolean;
  done: boolean;
}

export type StepKeys = StepKey[];

export interface FusionStepperChangeDetail {
  stepKey: string;
  allSteps: StepKey[];
}

interface ResolvedStep {
  element: FusionStep;
  key: string;
  title: string;
  description?: string;
  position: number;
  disabled: boolean;
  done: boolean;
  active: boolean;
  customBadge?: string;
}

/**
 * Multi-step workflow stepper styled with Equinor Design System (EDS) v2 semantic tokens.
 * Supports controlled (`stepKey`) and uncontrolled (`initialStepKey`) modes, sequential
 * enforcement (`forceOrder`), horizontal and vertical layouts, inline horizontal titles,
 * dividers, custom step badges, and built-in Prev/Next navigation buttons.
 *
 * @element fwc-stepper
 * @slot - `<fwc-step>` child elements defining each step and its content.
 * @fires change - Dispatched when the active step changes with `{ stepKey, allSteps }`.
 */
export class FusionStepper extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
      box-sizing: border-box;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      --fwc-stepper-badge-size: 1.75rem;
    }

    .container {
      display: flex;
      flex-direction: column;
      width: 100%;
      box-sizing: border-box;
    }

    :host([vertical-steps]) .container {
      flex-direction: row;
      align-items: flex-start;
    }

    .header {
      display: flex;
      flex-direction: row;
      align-items: flex-start;
      gap: var(--eds-spacing-horizontal-md, 16px);
      padding-bottom: var(--eds-spacing-vertical-md, 16px);
      box-sizing: border-box;
    }

    :host([vertical-steps]) .header {
      flex-direction: column;
      flex: 0 0 auto;
      min-width: 14rem;
      max-width: 20rem;
      padding-bottom: 0;
      padding-right: var(--eds-spacing-horizontal-lg, 24px);
    }

    :host([divider]) .header {
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    :host([divider][vertical-steps]) .header {
      border-bottom: none;
      border-right: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    .controls {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-3xs, 4px);
      flex-shrink: 0;
    }

    .nav-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 2.25rem;
      height: 2.25rem;
      padding: 0;
      border: 1px solid transparent;
      border-radius: 50%;
      background: transparent;
      color: var(--eds-color-text-accent-subtle, #007079);
      cursor: pointer;
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    .nav-btn:hover:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
    }

    .nav-btn:active:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-muted-active, #c3e0e2);
    }

    .nav-btn:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 2px;
    }

    .nav-btn:disabled {
      color: var(--eds-color-text-disabled, #6f6f6f);
      cursor: not-allowed;
      opacity: 0.55;
    }

    .nav-btn fwc-icon {
      width: 1.25rem;
      height: 1.25rem;
    }

    /* ── Horizontal step list (default & horizontal-title) ── */
    .steps {
      display: flex;
      flex: 1 1 auto;
      min-width: 0;
      align-items: flex-start;
      overflow-x: auto;
      scrollbar-width: thin;
    }

    :host([vertical-steps]) .steps {
      flex-direction: column;
      width: 100%;
      overflow-x: visible;
    }

    .step-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex: 1 1 0;
      min-width: 7rem;
      box-sizing: border-box;
    }

    .step-button {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 100%;
      padding: 4px 0;
      border: none;
      background: transparent;
      color: inherit;
      font-family: inherit;
      cursor: pointer;
      outline: none;
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
    }

    .step-button[data-clickable='false'] {
      cursor: default;
    }

    .step-button:disabled {
      cursor: not-allowed;
    }

    .step-button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 2px;
    }

    .indicator-row {
      display: flex;
      align-items: center;
      width: 100%;
    }

    .connector {
      flex: 1 1 auto;
      height: 2px;
      background-color: var(--eds-color-border-neutral-subtle, #dcdcdc);
      transition: background-color 150ms ease;
    }

    .connector--before {
      margin-inline-end: 8px;
    }

    .connector--after {
      margin-inline-start: 8px;
    }

    .connector--hidden {
      background-color: transparent;
    }

    .connector--done {
      background-color: var(--eds-color-bg-success-fill-emphasis-default, #4bb748);
    }

    .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      width: var(--fwc-stepper-badge-size);
      height: var(--fwc-stepper-badge-size);
      border-radius: 50%;
      border: 1.5px solid var(--eds-color-border-neutral-medium, #bebebe);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      font-size: 0.8125rem;
      font-weight: 600;
      line-height: 1;
      box-sizing: border-box;
      transition:
        background-color 150ms ease,
        border-color 150ms ease,
        color 150ms ease;
    }

    .badge fwc-icon {
      width: 1rem;
      height: 1rem;
    }

    .badge[data-state='done'] {
      border-color: var(--eds-color-border-success-strong, #4bb748);
      background-color: var(--eds-color-bg-success-fill-muted-default, #e6faec);
      color: var(--eds-color-text-success-subtle, #206b2e);
    }

    .badge[data-state='active'] {
      border-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
    }

    .badge[data-state='disabled'] {
      border-color: var(--eds-color-border-disabled, #dcdcdc);
      background-color: var(--eds-color-bg-disabled, #eaeaea);
      color: var(--eds-color-text-disabled, #6f6f6f);
    }

    .meta {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 2px;
      padding: var(--eds-spacing-vertical-xs, 8px) var(--eds-spacing-horizontal-xs, 8px) 0;
      min-width: 0;
    }

    .step-title {
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.3;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .step-title[data-active='true'] {
      font-weight: 700;
      color: var(--eds-color-text-accent-subtle, #007079);
    }

    .step-title[data-disabled='true'] {
      color: var(--eds-color-text-disabled, #6f6f6f);
    }

    .step-description {
      font-size: 0.75rem;
      font-weight: 400;
      line-height: 1.35;
      color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .step-description[data-disabled='true'] {
      color: var(--eds-color-text-disabled, #6f6f6f);
    }

    .step-button[data-clickable='true']:hover:not(:disabled) .badge[data-state='default'] {
      border-color: var(--eds-color-border-accent-strong, #007079);
      color: var(--eds-color-text-accent-subtle, #007079);
    }

    /* ── Horizontal title variant (title sits beside badge) ── */
    :host([horizontal-title]:not([vertical-steps])) .step-item {
      flex-direction: row;
      align-items: center;
      flex: 1 1 auto;
      min-width: 0;
    }

    :host([horizontal-title]:not([vertical-steps])) .step-item--last {
      flex: 0 0 auto;
    }

    :host([horizontal-title]:not([vertical-steps])) .step-button {
      flex-direction: row;
      align-items: center;
      width: auto;
      gap: var(--eds-spacing-horizontal-xs, 8px);
      padding-inline: 4px;
    }

    :host([horizontal-title]:not([vertical-steps])) .meta {
      align-items: flex-start;
      text-align: left;
      padding: 0;
    }

    .connector-inline {
      flex: 1 1 1.5rem;
      min-width: 1rem;
      height: 2px;
      margin-inline: var(--eds-spacing-horizontal-xs, 8px);
      background-color: var(--eds-color-border-neutral-subtle, #dcdcdc);
      transition: background-color 150ms ease;
    }

    .connector-inline--done {
      background-color: var(--eds-color-bg-success-fill-emphasis-default, #4bb748);
    }

    /* ── Vertical steps layout ── */
    :host([vertical-steps]) .step-item {
      flex-direction: row;
      align-items: stretch;
      flex: 0 0 auto;
      width: 100%;
      min-width: 0;
    }

    :host([vertical-steps]) .step-button {
      flex-direction: row;
      align-items: stretch;
      gap: var(--eds-spacing-horizontal-sm, 12px);
      padding: 2px 4px;
    }

    .vertical-rail {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex-shrink: 0;
    }

    .connector-vertical {
      width: 2px;
      flex: 1 1 auto;
      min-height: 1.5rem;
      margin-block: 4px;
      background-color: var(--eds-color-border-neutral-subtle, #dcdcdc);
      transition: background-color 150ms ease;
    }

    .connector-vertical--done {
      background-color: var(--eds-color-bg-success-fill-emphasis-default, #4bb748);
    }

    :host([vertical-steps]) .meta {
      align-items: flex-start;
      text-align: left;
      padding: 2px 0 var(--eds-spacing-vertical-md, 16px);
    }

    :host([vertical-steps]) .step-item--last .meta {
      padding-bottom: 2px;
    }

    /* ── Content area ── */
    .content {
      flex: 1 1 auto;
      min-width: 0;
      padding-top: var(--eds-spacing-vertical-md, 16px);
      box-sizing: border-box;
    }

    :host([vertical-steps]) .content {
      padding-top: 0;
      padding-left: var(--eds-spacing-horizontal-lg, 24px);
    }
  `;

  @property({ type: String, attribute: 'step-key' })
  stepKey?: string;

  @property({ type: String, attribute: 'initial-step-key' })
  initialStepKey?: string;

  @property({ type: Boolean, reflect: true, attribute: 'force-order' })
  forceOrder = false;

  @property({ type: Boolean, reflect: true, attribute: 'hide-nav-buttons' })
  hideNavButtons = false;

  @property({ type: Boolean, reflect: true, attribute: 'vertical-steps' })
  verticalSteps = false;

  @property({ type: Boolean, reflect: true, attribute: 'horizontal-title' })
  horizontalTitle = false;

  @property({ type: Boolean, reflect: true })
  divider = false;

  @state()
  private currentStepKey = '';

  @state()
  private stepsVersion = 0;

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('fwc-step-updated', this.handleStepUpdated);
  }

  override disconnectedCallback(): void {
    this.removeEventListener('fwc-step-updated', this.handleStepUpdated);
    super.disconnectedCallback();
  }

  protected override willUpdate(changedProperties: PropertyValues<this>): void {
    if (changedProperties.has('stepKey') && this.stepKey !== undefined) {
      this.currentStepKey = this.stepKey;
    } else if (
      changedProperties.has('initialStepKey') &&
      this.stepKey === undefined &&
      !this.currentStepKey &&
      this.initialStepKey
    ) {
      this.currentStepKey = this.initialStepKey;
    }
  }

  protected override updated(): void {
    this.syncStepElements();
  }

  /** Returns the currently active step key. */
  public get activeStepKey(): string {
    if (this.stepKey !== undefined) {
      return this.stepKey;
    }
    if (this.currentStepKey) {
      return this.currentStepKey;
    }
    if (this.initialStepKey) {
      return this.initialStepKey;
    }
    const first = this.getStepElements()[0];
    return first?.stepKey ?? '';
  }

  /** Advances to the next available (non-disabled) step. */
  public next(): void {
    const resolved = this.getResolvedSteps();
    const active = resolved.find((s) => s.active);
    if (!active) {
      return;
    }
    const target = resolved.find((s) => s.position > active.position && !s.disabled);
    if (target) {
      this.selectStep(target.key);
    }
  }

  /** Moves to the previous available (non-disabled) step. */
  public previous(): void {
    const resolved = this.getResolvedSteps();
    const active = resolved.find((s) => s.active);
    if (!active) {
      return;
    }
    const candidates = resolved.filter((s) => s.position < active.position && !s.disabled);
    const target = candidates[candidates.length - 1];
    if (target) {
      this.selectStep(target.key);
    }
  }

  /** Navigates directly to a step by `stepKey` (if it exists and is not disabled). */
  public goToStep(targetKey: string): void {
    const resolved = this.getResolvedSteps();
    const target = resolved.find((s) => s.key === targetKey);
    if (target && !target.disabled) {
      this.selectStep(target.key);
    }
  }

  private readonly handleStepUpdated = (event: Event): void => {
    event.stopPropagation();
    this.stepsVersion += 1;
  };

  private handleSlotChange(): void {
    const elements = this.getStepElements();
    if (!this.currentStepKey && this.stepKey === undefined) {
      const initial =
        this.initialStepKey && elements.some((el) => el.stepKey === this.initialStepKey)
          ? this.initialStepKey
          : (elements[0]?.stepKey ?? '');
      if (initial) {
        this.currentStepKey = initial;
      }
    }
    this.stepsVersion += 1;
    this.syncStepElements();
  }

  private getStepElements(): FusionStep[] {
    return Array.from(this.children).filter(
      (el): el is FusionStep => el.tagName.toLowerCase() === FUSION_STEP_TAG,
    );
  }

  private getResolvedSteps(): ResolvedStep[] {
    const elements = this.getStepElements();
    const activeKey = this.activeStepKey;
    const activeIdx = elements.findIndex((el) => el.stepKey === activeKey);
    const resolvedActiveIdx = activeIdx !== -1 ? activeIdx : 0;
    const activePosition = resolvedActiveIdx + 1;

    return elements.map((element, index) => {
      const position = element.position ?? index + 1;
      const isActive = index === resolvedActiveIdx;
      const isDone = this.forceOrder ? position < activePosition : Boolean(element.done);
      return {
        element,
        key: element.stepKey || `step-${position}`,
        title: element.title,
        description: element.description,
        position,
        disabled: Boolean(element.disabled),
        done: isDone,
        active: isActive,
        customBadge: element.getCustomBadgeText(),
      };
    });
  }

  private syncStepElements(): void {
    const resolved = this.getResolvedSteps();
    for (const step of resolved) {
      if (step.element.active !== step.active) {
        step.element.active = step.active;
      }
    }
  }

  private selectStep(nextKey: string): void {
    const currentSteps = this.getResolvedSteps();
    const target = currentSteps.find((s) => s.key === nextKey);
    if (!target || target.disabled || target.key === this.activeStepKey) {
      return;
    }

    if (this.stepKey === undefined) {
      this.currentStepKey = nextKey;
    }

    const updatedSteps = currentSteps.map((s) => ({
      key: s.key,
      position: s.position,
      disabled: s.disabled,
      done: this.forceOrder ? s.position < target.position : s.done,
    }));

    this.dispatchEvent(
      new CustomEvent<FusionStepperChangeDetail>('change', {
        detail: {
          stepKey: nextKey,
          allSteps: updatedSteps,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleStepClick(step: ResolvedStep): void {
    if (this.forceOrder || step.disabled) {
      return;
    }
    this.selectStep(step.key);
  }

  private renderBadge(step: ResolvedStep) {
    const badgeState = step.disabled
      ? 'disabled'
      : step.active
        ? 'active'
        : step.done
          ? 'done'
          : 'default';

    const content = step.customBadge
      ? step.customBadge
      : step.done
        ? html`<fwc-icon name="done"></fwc-icon>`
        : step.position;

    return html`
      <span class="badge" part="badge" data-state=${badgeState} aria-hidden="true">
        ${content}
      </span>
    `;
  }

  private renderMeta(step: ResolvedStep) {
    return html`
      <span class="meta" part="meta">
        <span
          class="step-title"
          part="title"
          data-active=${step.active ? 'true' : 'false'}
          data-disabled=${step.disabled ? 'true' : 'false'}
        >
          ${step.title}
        </span>
        ${
          step.description
            ? html`
                <span
                  class="step-description"
                  part="description"
                  data-disabled=${step.disabled ? 'true' : 'false'}
                >
                  ${step.description}
                </span>
              `
            : nothing
        }
      </span>
    `;
  }

  private renderStepItem(step: ResolvedStep, index: number, steps: ResolvedStep[]) {
    const isFirst = index === 0;
    const isLast = index === steps.length - 1;
    const prevStep = index > 0 ? steps[index - 1] : undefined;
    const clickable = !this.forceOrder && !step.disabled;

    if (this.verticalSteps) {
      return html`
        <div class="step-item ${isLast ? 'step-item--last' : ''}" part="step-item">
          <button
            type="button"
            class="step-button"
            part="step"
            data-step-key=${step.key}
            data-clickable=${clickable ? 'true' : 'false'}
            aria-current=${step.active ? 'step' : 'false'}
            aria-disabled=${!clickable ? 'true' : nothing}
            ?disabled=${step.disabled}
            @click=${() => this.handleStepClick(step)}
          >
            <span class="vertical-rail">
              ${this.renderBadge(step)}
              ${
                !isLast
                  ? html`
                      <span
                        class="connector-vertical ${step.done ? 'connector-vertical--done' : ''}"
                        aria-hidden="true"
                      ></span>
                    `
                  : nothing
              }
            </span>
            ${this.renderMeta(step)}
          </button>
        </div>
      `;
    }

    if (this.horizontalTitle) {
      return html`
        <div class="step-item ${isLast ? 'step-item--last' : ''}" part="step-item">
          <button
            type="button"
            class="step-button"
            part="step"
            data-step-key=${step.key}
            data-clickable=${clickable ? 'true' : 'false'}
            aria-current=${step.active ? 'step' : 'false'}
            aria-disabled=${!clickable ? 'true' : nothing}
            ?disabled=${step.disabled}
            @click=${() => this.handleStepClick(step)}
          >
            ${this.renderBadge(step)}
            ${this.renderMeta(step)}
          </button>
          ${
            !isLast
              ? html`
                  <span
                    class="connector-inline ${step.done ? 'connector-inline--done' : ''}"
                    aria-hidden="true"
                  ></span>
                `
              : nothing
          }
        </div>
      `;
    }

    return html`
      <div class="step-item ${isLast ? 'step-item--last' : ''}" part="step-item">
        <button
          type="button"
          class="step-button"
          part="step"
          data-step-key=${step.key}
          data-clickable=${clickable ? 'true' : 'false'}
          aria-current=${step.active ? 'step' : 'false'}
          aria-disabled=${!clickable ? 'true' : nothing}
          ?disabled=${step.disabled}
          @click=${() => this.handleStepClick(step)}
        >
          <span class="indicator-row">
            <span
              class="connector connector--before ${isFirst ? 'connector--hidden' : ''} ${!isFirst && prevStep?.done ? 'connector--done' : ''}"
              aria-hidden="true"
            ></span>
            ${this.renderBadge(step)}
            <span
              class="connector connector--after ${isLast ? 'connector--hidden' : ''} ${!isLast && step.done ? 'connector--done' : ''}"
              aria-hidden="true"
            ></span>
          </span>
          ${this.renderMeta(step)}
        </button>
      </div>
    `;
  }

  override render() {
    // Reference stepsVersion so Lit re-renders when child step metadata changes.
    void this.stepsVersion;
    const steps = this.getResolvedSteps();
    const active = steps.find((s) => s.active);
    const canPrev = active ? steps.some((s) => s.position < active.position && !s.disabled) : false;
    const canNext = active ? steps.some((s) => s.position > active.position && !s.disabled) : false;

    return html`
      <div class="container" part="container">
        <div class="header" part="header">
          ${
            !this.hideNavButtons
              ? html`
                  <div class="controls" part="controls">
                    <button
                      type="button"
                      class="nav-btn"
                      part="prev-button"
                      aria-label="Previous step"
                      ?disabled=${!canPrev}
                      @click=${() => this.previous()}
                    >
                      <fwc-icon name="arrow_back"></fwc-icon>
                    </button>
                    <button
                      type="button"
                      class="nav-btn"
                      part="next-button"
                      aria-label="Next step"
                      ?disabled=${!canNext}
                      @click=${() => this.next()}
                    >
                      <fwc-icon name="arrow_forward"></fwc-icon>
                    </button>
                  </div>
                `
              : nothing
          }
          <nav class="steps" part="steps" aria-label="Steps">
            ${steps.map((step, index) => this.renderStepItem(step, index, steps))}
          </nav>
        </div>
        <div class="content" part="content">
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `;
  }
}

export function defineFusionStepper(): void {
  defineFusionIcon();
  defineFusionStep();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_STEPPER_TAG)) {
    customElements.define(FUSION_STEPPER_TAG, FusionStepper);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_STEPPER_TAG]: FusionStepper;
  }
}
