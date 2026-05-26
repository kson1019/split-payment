export const spacing = {
  /** Thumb padding for toggle/slider controls */
  thumbPadding: {
    small: '4px',
    medium: '6px',
  },

  /** Named spacing primitives */
  small: '2px',

  /** Minimum widths */
  minWidth: {
    mw160: '160px',
  },

  /** Fixed sizes */
  logo: '64px',
  contentWidth: '375px',
  screenWidth: '375px',
} as const;

export const borderRadius = {
  xSmall: '4px',
  medium: '12px',
  round: '9999px',
} as const;

export type Spacing = typeof spacing;
export type BorderRadius = typeof borderRadius;
