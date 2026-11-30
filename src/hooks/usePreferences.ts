import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FontScale, SortOption, ThemeMode, ViewMode } from '../types/catalog';
import {
  DEFAULT_PREFERENCES,
  clearPreferences,
  loadPreferences,
  savePreferences,
  type UserPreferences,
} from '../utils/storage';

const FONT_SCALE_MAP: Record<FontScale, string> = {
  normal: '100%',
  large: '112.5%',
  xlarge: '125%',
};

export function usePreferences() {
  const [prefs, setPrefs] = useState<UserPreferences>(() => loadPreferences());

  useEffect(() => {
    savePreferences(prefs);
  }, [prefs]);

  useEffect(() => {
    const root = document.documentElement;
    if (prefs.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [prefs.theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = FONT_SCALE_MAP[prefs.fontScale];
  }, [prefs.fontScale]);

  useEffect(() => {
    const root = document.documentElement;
    if (prefs.highContrast) {
      root.setAttribute('data-high-contrast', 'true');
    } else {
      root.removeAttribute('data-high-contrast');
    }
  }, [prefs.highContrast]);

  useEffect(() => {
    const root = document.documentElement;
    if (prefs.reducedMotion) {
      root.setAttribute('data-reduced-motion', 'true');
    } else {
      root.removeAttribute('data-reduced-motion');
    }
  }, [prefs.reducedMotion]);

  const favoriteSet = useMemo(() => new Set(prefs.favoriteIds), [prefs.favoriteIds]);

  const setViewMode = useCallback((viewMode: ViewMode) => {
    setPrefs((prev) => (prev.viewMode === viewMode ? prev : { ...prev, viewMode }));
  }, []);

  const toggleTheme = useCallback(() => {
    setPrefs((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setPrefs((prev) => (prev.theme === theme ? prev : { ...prev, theme }));
  }, []);

  const setSortBy = useCallback((sortBy: SortOption) => {
    setPrefs((prev) => (prev.sortBy === sortBy ? prev : { ...prev, sortBy }));
  }, []);

  const toggleFavorite = useCallback((appId: string) => {
    setPrefs((prev) => {
      const exists = prev.favoriteIds.includes(appId);
      const favoriteIds = exists
        ? prev.favoriteIds.filter((id) => id !== appId)
        : [...prev.favoriteIds, appId];
      return { ...prev, favoriteIds };
    });
  }, []);

  const setFontScale = useCallback((fontScale: FontScale) => {
    setPrefs((prev) => (prev.fontScale === fontScale ? prev : { ...prev, fontScale }));
  }, []);

  const toggleHighContrast = useCallback(() => {
    setPrefs((prev) => ({ ...prev, highContrast: !prev.highContrast }));
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setPrefs((prev) => ({ ...prev, reducedMotion: !prev.reducedMotion }));
  }, []);

  const resetAllPreferences = useCallback(() => {
    clearPreferences();
    setPrefs({ ...DEFAULT_PREFERENCES, favoriteIds: [] });
  }, []);

  return {
    prefs,
    favoriteSet,
    setViewMode,
    toggleTheme,
    setTheme,
    setSortBy,
    toggleFavorite,
    setFontScale,
    toggleHighContrast,
    toggleReducedMotion,
    resetAllPreferences,
  };
}
