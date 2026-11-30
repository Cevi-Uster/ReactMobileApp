export const BORDER_RADIUS = 20;

/** Abstände und Schriftgrössen. Schriften skalieren mit der Systemeinstellung (Dynamic Type). */
export const Spacing = { xs: 4, sm: 8, md: 16, lg: 24 } as const;
export const Typography = {
  title: { fontSize: 24, fontWeight: 'bold' },
  heading: { fontSize: 17, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 23 },
  label: { fontSize: 16, fontWeight: '600' },
  meta: { fontSize: 15, fontWeight: '600' },
} as const;

export type ThemeColors = {
  text: string;
  subtle: string;
  background: string;
  card: string;
  border: string;
  inputBorder: string;
  /** Tab-Tint, Zurück-Button, Spinner, Checkbox. */
  primary: string;
  /** Button-Hintergrund und Schrift darauf (Kontrast ≥ 4.5:1). */
  buttonBackground: string;
  buttonText: string;
  /** Datum und Hervorhebungen als Text. */
  accent: string;
  error: string;
};

const CEVI_BLUE = '#003d8f';

export const Colors: { light: ThemeColors; dark: ThemeColors } = {
  light: {
    text: '#000000',
    subtle: '#555555',
    background: '#ffffff',
    card: '#ffffff',
    border: '#d9d9d9',
    inputBorder: '#8e8e93',
    primary: CEVI_BLUE,
    buttonBackground: CEVI_BLUE,
    buttonText: '#ffffff',
    accent: '#0067c0',
    error: '#c62828',
  },
  dark: {
    text: '#ffffff',
    subtle: '#aaaaaa',
    background: '#151718',
    card: '#1f2123',
    border: '#333333',
    inputBorder: '#6b6b70',
    primary: '#ffffff',
    buttonBackground: '#ffffff',
    buttonText: CEVI_BLUE,
    accent: '#4db3ff',
    error: '#ef9a9a',
  },
};
