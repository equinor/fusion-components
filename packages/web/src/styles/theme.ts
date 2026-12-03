/**
 * Internal EDS v2 theme token bridge compatible with upstream
 * `@equinor/fusion-web-theme` CSS template lookups.
 *
 * Maps semantic color, spacing, typography, and elevation tokens to
 * `@equinor/eds-tokens` v2 CSS custom properties with EDS fallback values.
 */

export interface ColorToken {
  readonly value: { readonly hex: string };
  getVariable: (prop?: 'color') => string;
}

export interface SpacingToken {
  getVariable: (prop?: 'padding') => string;
}

export interface ElevationToken {
  getVariable: (prop?: 'shadow') => string;
}

export interface TypographyToken {
  getVariable: (prop: 'fontFamily' | 'fontSize' | 'fontWeight' | 'lineHeight' | 'color') => string;
}

const colorToken = (cssVar: string, fallback: string): ColorToken => ({
  value: { hex: fallback },
  getVariable: () => `var(${cssVar}, ${fallback})`,
});

const spacingToken = (cssVar: string, fallback: string): SpacingToken => ({
  getVariable: () => `var(${cssVar}, ${fallback})`,
});

const elevationToken = (fallback: string): ElevationToken => ({
  getVariable: () => fallback,
});

const typographyToken = (props: {
  fontFamily?: string;
  fontSize: string;
  fontWeight?: string;
  lineHeight?: string;
  color?: string;
}): TypographyToken => ({
  getVariable: (prop) => {
    switch (prop) {
      case 'fontFamily':
        return (
          props.fontFamily ?? 'Equinor, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
        );
      case 'fontSize':
        return props.fontSize;
      case 'fontWeight':
        return props.fontWeight ?? '400';
      case 'lineHeight':
        return props.lineHeight ?? '1.5';
      case 'color':
        return props.color ?? 'var(--eds-color-text-neutral-strong, #3d3d3d)';
    }
  },
});

export const theme = {
  colors: {
    infographic: {
      primary__moss_green_100: colorToken('--eds-color-bg-accent-fill-emphasis-default', '#007079'),
    },
    interactive: {
      primary__resting: colorToken('--eds-color-bg-accent-fill-emphasis-default', '#007079'),
      primary__hover: colorToken('--eds-color-bg-accent-fill-emphasis-hover', '#004f55'),
      primary__hover_alt: colorToken('--eds-color-bg-accent-fill-muted-default', '#deedee'),
      primary__selected_highlight: colorToken(
        '--eds-color-bg-accent-fill-muted-default',
        '#e6faec',
      ),
      primary__selected_hover: colorToken('--eds-color-bg-accent-fill-muted-hover', '#c3f3d2'),
      secondary__resting: colorToken('--eds-color-bg-neutral-fill-emphasis-default', '#243746'),
      secondary__highlight: colorToken('--eds-color-bg-neutral-fill-muted-hover', '#d5eaf4'),
      secondary__link_hover: colorToken('--eds-color-bg-neutral-fill-emphasis-hover', '#18252f'),
      danger__resting: colorToken('--eds-color-bg-danger-fill-emphasis-default', '#eb0000'),
      danger__hover: colorToken('--eds-color-bg-danger-fill-emphasis-hover', '#b30d2f'),
      danger__highlight: colorToken('--eds-color-bg-danger-fill-muted-default', '#ffc1c1'),
      danger__text: colorToken('--eds-color-text-danger-subtle', '#b30d2f'),
      success__resting: colorToken('--eds-color-bg-success-fill-emphasis-default', '#4bb748'),
      success__hover: colorToken('--eds-color-bg-success-fill-emphasis-hover', '#358132'),
      warning__resting: colorToken('--eds-color-bg-warning-fill-emphasis-default', '#ff9200'),
      warning__hover: colorToken('--eds-color-bg-warning-fill-emphasis-hover', '#ad6200'),
      disabled__fill: colorToken('--eds-color-bg-disabled', '#eaeaea'),
      disabled__border: colorToken('--eds-color-border-disabled', '#dcdcdc'),
      disabled__text: colorToken('--eds-color-text-disabled', '#bebebe'),
      focus: colorToken('--eds-color-border-focus', '#007079'),
      icon_on_interactive_colors: colorToken(
        '--eds-color-text-accent-strong-on-emphasis',
        '#ffffff',
      ),
    },
    logo: {
      fill_positive: colorToken('--eds-color-bg-danger-fill-emphasis-default', '#ff1243'),
    },
    text: {
      static_icons__default: colorToken('--eds-color-text-neutral-strong', '#3d3d3d'),
      static_icons__secondary: colorToken('--eds-color-text-neutral-subtle', '#565656'),
      static_icons__tertiary: colorToken('--eds-color-text-neutral-subtle', '#6f6f6f'),
      static_icons__primary_white: colorToken(
        '--eds-color-text-neutral-strong-on-emphasis',
        '#ffffff',
      ),
    },
    ui: {
      background__default: colorToken('--eds-color-bg-neutral-surface', '#ffffff'),
      background__light: colorToken('--eds-color-bg-neutral-canvas', '#f7f7f7'),
      background__medium: colorToken('--eds-color-border-neutral-subtle', '#dcdcdc'),
      background__danger: colorToken('--eds-color-bg-danger-fill-muted-default', '#ffc1c1'),
    },
  },
  elevation: {
    raised: elevationToken(
      '0 1px 5px rgba(0, 0, 0, 0.2), 0 3px 4px rgba(0, 0, 0, 0.12), 0 2px 4px rgba(0, 0, 0, 0.14)',
    ),
  },
  spacing: {
    comfortable: {
      x_small: spacingToken('--eds-spacing-horizontal-3xs', '4px'),
      small: spacingToken('--eds-spacing-horizontal-xs', '8px'),
      medium_small: spacingToken('--eds-spacing-horizontal-sm', '12px'),
      medium: spacingToken('--eds-spacing-horizontal-md', '16px'),
      large: spacingToken('--eds-spacing-horizontal-lg', '24px'),
    },
  },
  typography: {
    heading: {
      h2: typographyToken({ fontSize: '1.75rem', fontWeight: '400', lineHeight: '1.25' }),
      h6: typographyToken({ fontSize: '1rem', fontWeight: '500', lineHeight: '1.5' }),
    },
    input: {
      helper: typographyToken({ fontSize: '0.75rem', fontWeight: '500', lineHeight: '1.333' }),
      label: typographyToken({ fontSize: '0.75rem', fontWeight: '500', lineHeight: '1.333' }),
    },
    paragraph: {
      body_long: typographyToken({ fontSize: '1rem', fontWeight: '400', lineHeight: '1.5' }),
      body_short: typographyToken({ fontSize: '1rem', fontWeight: '400', lineHeight: '1.25' }),
      body_short_bold: typographyToken({ fontSize: '1rem', fontWeight: '700', lineHeight: '1.25' }),
      caption: typographyToken({ fontSize: '0.875rem', fontWeight: '500', lineHeight: '1.143' }),
      meta: typographyToken({ fontSize: '0.625rem', fontWeight: '400', lineHeight: '1.6' }),
    },
  },
} as const;

export default theme;
