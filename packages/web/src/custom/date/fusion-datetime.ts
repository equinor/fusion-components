import { format as formatDate, isValid } from 'date-fns';
import { enGB, enUS, type Locale, nb } from 'date-fns/locale';
import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';

export const FUSION_DATETIME_TAG = 'fusion-datetime';

export const FUSION_DATETIME_FORMATS = {
  date: 'PP',
  datetime: 'PPpp',
  time: 'p',
  iso: "yyyy-MM-dd'T'HH:mm:ssXXX",
} as const;

export type FusionDateTimePreset = keyof typeof FUSION_DATETIME_FORMATS;

const LOCALES: Record<string, Locale> = {
  'en-GB': enGB,
  enGB,
  'en-US': enUS,
  enUS,
  nb,
  'nb-NO': nb,
  no: nb,
};

export function resolveFusionDateLocale(code?: string): Locale {
  if (!code) {
    return enGB;
  }
  return LOCALES[code] ?? LOCALES[code.replace('_', '-')] ?? enGB;
}

export function coerceDate(value: Date | string | number | null | undefined): Date | undefined {
  if (value == null || value === '') {
    return undefined;
  }
  const date = value instanceof Date ? value : new Date(value);
  return isValid(date) ? date : undefined;
}

const dateAttrConverter = {
  fromAttribute(value: string | null): Date | undefined {
    return coerceDate(value);
  },
  toAttribute(value: Date | string | undefined): string | null {
    const parsed = coerceDate(value);
    return parsed ? parsed.toISOString() : null;
  },
};

const formatAttrConverter = {
  fromAttribute(value: string | null): string | undefined {
    if (!value) {
      return undefined;
    }
    if (value in FUSION_DATETIME_FORMATS) {
      return FUSION_DATETIME_FORMATS[value as FusionDateTimePreset];
    }
    return value;
  },
};

/**
 * Formats a `Date` or ISO date string inside a semantic `<time>` element using `date-fns`.
 *
 * @element fusion-datetime
 */
export class FusionDateTime extends LitElement {
  @property({ reflect: true, converter: dateAttrConverter })
  date?: Date | string = new Date();

  @property({ type: String, converter: formatAttrConverter })
  format?: FusionDateTimePreset | string;

  @property({ type: String })
  locale = 'en-GB';

  get resolvedDate(): Date | undefined {
    return coerceDate(this.date);
  }

  get formatted(): string {
    const parsed = this.resolvedDate;
    if (!parsed) {
      return '';
    }
    const rawFormat = this.format ?? 'datetime';
    const pattern =
      rawFormat in FUSION_DATETIME_FORMATS
        ? FUSION_DATETIME_FORMATS[rawFormat as FusionDateTimePreset]
        : rawFormat;
    const locale = resolveFusionDateLocale(this.locale);
    try {
      return formatDate(parsed, pattern, { locale });
    } catch {
      return formatDate(parsed, pattern, {
        locale,
        useAdditionalWeekYearTokens: true,
        useAdditionalDayOfYearTokens: true,
      });
    }
  }

  protected override createRenderRoot(): HTMLElement {
    return this;
  }

  override render() {
    const iso = this.resolvedDate?.toISOString();
    return html`<time datetime=${ifDefined(iso)}>${this.formatted}</time>`;
  }
}

export function defineFusionDateTime(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_DATETIME_TAG)) {
    customElements.define(FUSION_DATETIME_TAG, FusionDateTime);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_DATETIME_TAG]: FusionDateTime;
  }
}
