import React, { createContext, useCallback, useContext, useState } from 'react';
import { Platform } from 'react-native';
import { DARK_THEME, LIGHT_THEME, ThemePalette } from '../theme/theme';

const THEME_STORAGE_KEY = 'idk_portfolio_theme_v2';

interface ThemeContextValue {
  colors: ThemePalette;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  colors: DARK_THEME,
  isDark: true,
  toggleTheme: () => {},
});

function readStoredTheme(): boolean {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // Ignore storage access restriction
  }
  return true;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState<boolean>(readStoredTheme);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      if (Platform.OS === 'web' && typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
        } catch {
          // Ignore storage access restriction
        }
      }
      return next;
    });
  }, []);

  const colors = isDark ? DARK_THEME : LIGHT_THEME;

  return (
    <ThemeContext.Provider value={{ colors, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
