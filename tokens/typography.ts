export const typography = {
  fontFamily: {
    base: '"Open Sans", sans-serif',
  },

  fontSize: {
    bodySmall: '0.75rem',   // 12px
    bodyMedium: '0.875rem', // 14px
    bodyLarge: '1rem',      // 16px
    subtitle: '1.125rem',   // 18px
    bannerBody: '1.25rem',  // 20px
    bannerHeader: '1.5rem', // 24px
  },

  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
  },

  lineHeight: {
    bodySmall: '1rem',      // 16px
    bodyMedium: '1.25rem',  // 20px
    bodyLarge: '1.5rem',    // 24px
    subtitle: '1.75rem',    // 28px
    banner: '1',            // 100% (tight)
  },

  letterSpacing: {
    default: '0',
  },

  /** Composite text styles matching Figma token names exactly */
  textStyle: {
    bodySmall: {
      fontFamily: '"Open Sans", sans-serif',
      fontSize: '0.75rem',
      fontWeight: '400',
      lineHeight: '1rem',
      letterSpacing: '0',
    },
    bodyMedium: {
      fontFamily: '"Open Sans", sans-serif',
      fontSize: '0.875rem',
      fontWeight: '400',
      lineHeight: '1.25rem',
      letterSpacing: '0',
    },
    bodyMediumHeavier: {
      fontFamily: '"Open Sans", sans-serif',
      fontSize: '0.875rem',
      fontWeight: '600',
      lineHeight: '1.25rem',
      letterSpacing: '0',
    },
    bodyLarge: {
      fontFamily: '"Open Sans", sans-serif',
      fontSize: '1rem',
      fontWeight: '400',
      lineHeight: '1.5rem',
      letterSpacing: '0',
    },
    bodyLargeHeavier: {
      fontFamily: '"Open Sans", sans-serif',
      fontSize: '1rem',
      fontWeight: '600',
      lineHeight: '1.5rem',
      letterSpacing: '0',
    },
    subtitleMedium: {
      fontFamily: '"Open Sans", sans-serif',
      fontSize: '1.125rem',
      fontWeight: '400',
      lineHeight: '1.75rem',
      letterSpacing: '0',
    },
    bannerBody: {
      fontFamily: '"Open Sans", sans-serif',
      fontSize: '1.25rem',
      fontWeight: '400',
      lineHeight: '1',
      letterSpacing: '0',
    },
    bannerHeader: {
      fontFamily: '"Open Sans", sans-serif',
      fontSize: '1.5rem',
      fontWeight: '500',
      lineHeight: '1',
      letterSpacing: '0',
    },
  },
} as const;

export type Typography = typeof typography;
