import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type AppThemeId = 'slate' | 'navy' | 'emerald' | 'amber' | 'dark';

export interface AppThemeOption {
  id: AppThemeId;
  bn: string;
  en: string;
  headerHex: string;
  canvasHex: string;
  accentHex: string;
  isDark?: boolean;
}

export const APP_THEMES: AppThemeOption[] = [
  {
    id: 'slate',
    bn: 'ক্লাসিক স্লেট',
    en: 'Classic Slate',
    headerHex: '#0f172a',
    canvasHex: '#f1f5f9',
    accentHex: '#4f46e5',
  },
  {
    id: 'navy',
    bn: 'রয়্যাল ডেনিম',
    en: 'Royal Denim',
    headerHex: '#1e1b4b',
    canvasHex: '#eef2ff',
    accentHex: '#2563eb',
  },
  {
    id: 'emerald',
    bn: 'এমারেল্ড স্টুডিও',
    en: 'Emerald Studio',
    headerHex: '#064e3b',
    canvasHex: '#edf6f3',
    accentHex: '#059669',
  },
  {
    id: 'amber',
    bn: 'সোনালি স্টোন',
    en: 'Warm Stone',
    headerHex: '#292524',
    canvasHex: '#f7f4ef',
    accentHex: '#d97706',
  },
  {
    id: 'dark',
    bn: 'নাইট ডার্ক',
    en: 'Night Dark',
    headerHex: '#0f172a',
    canvasHex: '#0b1120',
    accentHex: '#6366f1',
    isDark: true,
  },
];

const THEME_STORAGE_KEY = 'smart_garments_theme_v1';

interface ThemeContextValue {
  theme: AppThemeId;
  setTheme: (theme: AppThemeId) => void;
  currentTheme: AppThemeOption;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<AppThemeId>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as AppThemeId | null;
      if (saved && APP_THEMES.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'slate';
  });

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const currentTheme = APP_THEMES.find((t) => t.id === theme) || APP_THEMES[0];

  return (
    <ThemeContext.Provider value={{ theme, setTheme: setThemeState, currentTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
