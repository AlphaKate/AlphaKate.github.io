import type { SortOption, ThemeMode, ViewMode } from '../types/catalog';

export const STORAGE_KEY = 'alphakate_apps_hub_prefs_v1';

export interface UserPreferences {
  viewMode: ViewMode;
  theme: ThemeMode;
  favoriteIds: string[];
  sortBy: SortOption;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  viewMode: 'grid',
  theme: 'light',
  favoriteIds: [],
  sortBy: 'default',
};

const VALID_VIEW_MODES: ReadonlySet<string> = new Set(['grid', 'list']);
const VALID_THEMES: ReadonlySet<string> = new Set(['light', 'dark']);
const VALID_SORTS: ReadonlySet<string> = new Set(['default', 'name', 'updated', 'host']);

function getDefaultStorage(): Storage | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

export function loadPreferences(storage?: Pick<Storage, 'getItem'>): UserPreferences {
  const target = storage ?? getDefaultStorage();
  if (!target) return { ...DEFAULT_PREFERENCES, favoriteIds: [] };

  try {
    const raw = target.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFERENCES, favoriteIds: [] };

    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return { ...DEFAULT_PREFERENCES, favoriteIds: [] };
    }

    const viewMode: ViewMode =
      typeof parsed.viewMode === 'string' && VALID_VIEW_MODES.has(parsed.viewMode)
        ? (parsed.viewMode as ViewMode)
        : DEFAULT_PREFERENCES.viewMode;

    const theme: ThemeMode =
      typeof parsed.theme === 'string' && VALID_THEMES.has(parsed.theme)
        ? (parsed.theme as ThemeMode)
        : DEFAULT_PREFERENCES.theme;

    const sortBy: SortOption =
      typeof parsed.sortBy === 'string' && VALID_SORTS.has(parsed.sortBy)
        ? (parsed.sortBy as SortOption)
        : DEFAULT_PREFERENCES.sortBy;

    const favoriteIds = Array.isArray(parsed.favoriteIds)
      ? Array.from(
          new Set(
            parsed.favoriteIds.filter(
              (item): item is string => typeof item === 'string' && item.trim().length > 0
            )
          )
        )
      : [];

    return { viewMode, theme, favoriteIds, sortBy };
  } catch {
    return { ...DEFAULT_PREFERENCES, favoriteIds: [] };
  }
}

export function savePreferences(
  prefs: UserPreferences,
  storage?: Pick<Storage, 'setItem'>
): void {
  const target = storage ?? getDefaultStorage();
  if (!target) return;

  try {
    target.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage write errors (e.g. private browsing / quota exceeded)
  }
}
