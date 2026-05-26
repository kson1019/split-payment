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
    raisedPrimary: '#ffffff',
    transparent: 'transparent',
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
    brandInteractive: '#005eb8',
    error: '#a82462',
  },
  illustration: {
    backgroundPrimary: '#eaf6ff',
    fillSecondary: '#0091da',
  },
  /** Raw primitive — use semantic tokens above in preference */
  primitive: {
    brightRed57: '#bf2155',
  },
} as const;

export type Colors = typeof colors;
