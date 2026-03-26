import { useState, useEffect, useCallback } from 'react';
import client from '../api/client';

type ThemePreference = 'light' | 'dark' | 'system';

const THEME_KEY = 'wht_theme';

function getSystemDark(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function applyTheme(preference: ThemePreference): boolean {
  const isDark = preference === 'dark' || (preference === 'system' && getSystemDark());
  if (isDark) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  return isDark;
}

export default function useTheme() {
  const [themePreference, setThemePreference] = useState<ThemePreference>(() => {
    // Use localStorage as fallback before API responds
    return (localStorage.getItem(THEME_KEY) as ThemePreference) ?? 'system';
  });
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = (localStorage.getItem(THEME_KEY) as ThemePreference) ?? 'system';
    return applyTheme(saved);
  });

  // Fetch preference from API on mount
  useEffect(() => {
    client
      .get<{ themePreference?: ThemePreference }>('/api/notifications/preferences')
      .then((res: { data: { themePreference?: ThemePreference } }) => {
        const pref = res.data.themePreference ?? 'system';
        setThemePreference(pref);
        const dark = applyTheme(pref);
        setIsDark(dark);
        localStorage.setItem(THEME_KEY, pref);
      })
      .catch(() => {
        // Fall back to localStorage value already applied
      });
  }, []);

  // React to system preference changes when in 'system' mode
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      if (themePreference === 'system') {
        const dark = applyTheme('system');
        setIsDark(dark);
      }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [themePreference]);

  const toggleTheme = useCallback(() => {
    setThemePreference((prev: ThemePreference) => {
      const next: ThemePreference =
        prev === 'light' ? 'dark' : prev === 'dark' ? 'system' : 'light';

      const dark = applyTheme(next);
      setIsDark(dark);
      localStorage.setItem(THEME_KEY, next);

      client
        .put('/api/notifications/preferences', { themePreference: next })
        .catch(() => {
          // Preference already applied locally; API failure is non-critical
        });

      return next;
    });
  }, []);

  return { themePreference, isDark, toggleTheme };
}
