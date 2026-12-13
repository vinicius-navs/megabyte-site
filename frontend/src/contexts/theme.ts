import { createContext } from 'react';

export type Theme = 'light' | 'dark';

export type ThemeContextValue = {
  /** `null` até a hidratação (o tema real já está aplicado no <html> pelo theme-init.js). */
  theme: Theme | null;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

export const THEME_STORAGE_KEY = 'megabyte-theme';
export const THEME_COLORS: Record<Theme, string> = { light: '#F8F7F3', dark: '#0A0A09' };

export const ThemeContext = createContext<ThemeContextValue | null>(null);
