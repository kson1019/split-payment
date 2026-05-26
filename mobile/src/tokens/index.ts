export const colors = {
  text: {
    regular: '#0f171f',
    regularInverse: '#ffffff',
    subdued: '#5b6c7b',
    info: '#402145',
    success: '#16695f',
    warning: '#804600',
    error: '#861349',
  },
  background: {
    primary: '#ffffff',
    secondary: '#f5f7fa',
    tertiary: '#eff2f5',
    header: '#f5f7fa',
    brand: '#005eb8',
    brandInteractive: '#005eb8',
    brandInteractiveInverse: '#ffffff',
  },
  icon: {
    regular: '#5b6c7b',
    brand: '#005eb8',
    interactive: '#005eb8',
    info: '#402145',
    success: '#248f81',
    warning: '#a86800',
    error: '#a82462',
  },
  border: {
    decorative: '#d3d9de',
    track: '#768799',
    input: '#768799',
    inputActive: '#005eb8',
    error: '#a82462',
  },
} as const;

export const radius = {
  xSmall: 4,
  medium: 12,
  round: 9999,
} as const;

export const fontSize = {
  bodySmall: 12,
  bodyMedium: 14,
  bodyLarge: 16,
  subtitle: 18,
  bannerBody: 20,
  navTitle: 17,
} as const;
