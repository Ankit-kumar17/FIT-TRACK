import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

import { STORAGE_KEYS } from '@/src/constants/storageKeys';
import { colorsByTheme } from '@/src/theme/colors';
import { tokens } from '@/src/theme/tokens';

const VALID_THEME_MODES = new Set(['system', 'light', 'dark']);

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState('system');
  const [isThemeLoaded, setIsThemeLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function hydrateThemePreference() {
      try {
        const storedMode = await AsyncStorage.getItem(STORAGE_KEYS.THEME_MODE);
        if (isMounted && storedMode && VALID_THEME_MODES.has(storedMode)) {
          setThemeModeState(storedMode);
        }
      } catch (error) {
        if (__DEV__) {
          console.warn('[FitTrack] Failed to load theme preference:', error);
        }
      } finally {
        if (isMounted) {
          setIsThemeLoaded(true);
        }
      }
    }

    hydrateThemePreference();

    return () => {
      isMounted = false;
    };
  }, []);

  const resolvedTheme = useMemo(() => {
    if (themeMode === 'light' || themeMode === 'dark') {
      return themeMode;
    }
    return systemScheme === 'light' ? 'light' : 'dark';
  }, [themeMode, systemScheme]);

  const setThemeMode = useCallback(async (nextMode) => {
    if (!VALID_THEME_MODES.has(nextMode)) {
      return;
    }

    setThemeModeState(nextMode);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.THEME_MODE, nextMode);
    } catch (error) {
      if (__DEV__) {
        console.warn('[FitTrack] Failed to save theme preference:', error);
      }
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const nextMode = resolvedTheme === 'dark' ? 'light' : 'dark';
    setThemeMode(nextMode);
  }, [resolvedTheme, setThemeMode]);

  const value = useMemo(() => {
    const isDark = resolvedTheme === 'dark';
    return {
      themeMode,
      systemTheme: systemScheme === 'light' ? 'light' : 'dark',
      resolvedTheme,
      isDark,
      isThemeLoaded,
      colors: colorsByTheme[resolvedTheme],
      tokens,
      setThemeMode,
      toggleTheme,
    };
  }, [themeMode, systemScheme, resolvedTheme, isThemeLoaded, setThemeMode, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside a ThemeProvider');
  }
  return context;
}

export default ThemeProvider;
