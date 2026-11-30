import { useCallback, useEffect, useMemo, useState } from 'react';
import type { SortOption, ThemeMode, ViewMode } from '../types/catalog';
import { loadPreferences, savePreferences, type UserPreferences } from '../utils/storage';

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

  return {
    prefs,
    favoriteSet,
    setViewMode,
    toggleTheme,
    setTheme,
    setSortBy,
    toggleFavorite,
  };
}
