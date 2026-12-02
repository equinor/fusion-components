import { formatDistance, formatRelative } from 'date-fns';
import { html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import {
  coerceDate,
  defineFusionDateTime,
  type FusionDateTimePreset,
  resolveFusionDateLocale,
} from './fusion-datetime.js';

export const FUSION_DATERANGE_TAG = 'fusion-daterange';

export type FusionDateRangeVariant = 'datetime' | 'distance' | 'relative';
export type FusionWeekDay = 0 | 1 | 2 | 3 | 4 | 5 | 6;

const dateAttrConverter = {
  fromAttribute(value: string | null): Date | undefined {
    return coerceDate(value);
  },
  toAttribute(value: Date | string | undefined): string | null {
    const parsed = coerceDate(value);
    return parsed ? parsed.toISOString() : null;
  },
};

/**
 * Formats a date range as formatted timestamps (`datetime`), human distance
 * (`distance`), or relative calendar expression (`relative`) using `date-fns`.
 *
 * @element fusion-daterange
 */
export class FusionDateRange extends LitElement {
  @property({ converter: dateAttrConverter })
  from: Date | string = new Date();

  @property({ converter: dateAttrConverter })
  to?: Date | string;

  @property({ type: String, reflect: true })
  variant: FusionDateRangeVariant = 'datetime';

  @property({ type: String })
  format?: FusionDateTimePreset | string;

  @property({ type: String, reflect: true })
  locale = 'en-GB';

  @property({ type: Boolean })
  seconds = false;

  @property({ type: Number })
  weekstart: FusionWeekDay = 1;

  @property({ type: Boolean })
  suffix = false;

  @property({ type: Boolean })
  capitalize = false;

  protected override createRenderRoot(): HTMLElement {
    return this;
  }

  private get fromDate(): Date {
    return coerceDate(this.from) ?? new Date();
  }

  private get toDate(): Date | undefined {
    return coerceDate(this.to);
  }

  private formatText(text: string): string {
    if (this.capitalize && text.length > 0) {
      return text.charAt(0).toUpperCase() + text.slice(1);
    }
    return text;
  }

  get distance(): string {
    return this.formatText(
      formatDistance(this.fromDate, this.toDate ?? new Date(), {
        locale: resolveFusionDateLocale(this.locale),
        addSuffix: this.suffix,
        includeSeconds: this.seconds,
      }),
    );
  }

  get relative(): string {
    return this.formatText(
      formatRelative(this.fromDate, this.toDate ?? new Date(), {
        locale: resolveFusionDateLocale(this.locale),
        weekStartsOn: this.weekstart,
      }),
    );
  }

  override render() {
    const effectiveVariant: FusionDateRangeVariant =
      this.format !== undefined && this.variant === 'datetime' ? 'datetime' : this.variant;

    if (effectiveVariant === 'distance') {
      return html`<span>${this.distance}</span>`;
    }

    if (effectiveVariant === 'relative') {
      return html`<span>${this.relative}</span>`;
    }

    const toDate = this.toDate;
    return html`
      <fusion-datetime
        .date=${this.fromDate}
        locale=${this.locale}
        format=${ifDefined(this.format)}
      ></fusion-datetime>
      ${
        toDate
          ? html`
              <span aria-hidden="true"> – </span>
              <fusion-datetime
                .date=${toDate}
                locale=${this.locale}
                format=${ifDefined(this.format)}
              ></fusion-datetime>
            `
          : nothing
      }
    `;
  }
}

export function defineFusionDateRange(): void {
  defineFusionDateTime();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_DATERANGE_TAG)) {
    customElements.define(FUSION_DATERANGE_TAG, FusionDateRange);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_DATERANGE_TAG]: FusionDateRange;
  }
}
