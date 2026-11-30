import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PREFERENCES,
  STORAGE_KEY,
  clearPreferences,
  loadPreferences,
  savePreferences,
} from '../src/utils/storage';

describe('safe user preferences storage', () => {
  it('returns defaults when storage is undefined or empty', () => {
    expect(loadPreferences(undefined)).toEqual(DEFAULT_PREFERENCES);
    expect(loadPreferences({ getItem: () => null })).toEqual(DEFAULT_PREFERENCES);
  });

  it('recovers gracefully from corrupted JSON or throwing storage', () => {
    expect(loadPreferences({ getItem: () => '{broken json' })).toEqual(DEFAULT_PREFERENCES);
    expect(
      loadPreferences({
        getItem: () => {
          throw new Error('SecurityError: Safari private mode');
        },
      })
    ).toEqual(DEFAULT_PREFERENCES);

    expect(() =>
      savePreferences(DEFAULT_PREFERENCES, {
        setItem: () => {
          throw new Error('QuotaExceededError');
        },
      })
    ).not.toThrow();

    expect(() =>
      clearPreferences({
        removeItem: () => {
          throw new Error('SecurityError');
        },
      })
    ).not.toThrow();
  });

  it('maintains backward compatibility and sanitizes invalid enum and boolean fields', () => {
    const loadedLegacy = loadPreferences({
      getItem: () =>
        JSON.stringify({
          viewMode: 'list',
          theme: 'invalid-theme',
          favoriteIds: ['doc-scanner', 123, 'doc-scanner', 'daily-process'],
          sortBy: 'updated',
        }),
    });

    expect(loadedLegacy).toEqual({
      viewMode: 'list',
      theme: 'light',
      favoriteIds: ['doc-scanner', 'daily-process'],
      sortBy: 'updated',
      fontScale: 'normal',
      highContrast: false,
      reducedMotion: false,
    });

    const loadedBadA11y = loadPreferences({
      getItem: () =>
        JSON.stringify({
          fontScale: 'huge',
          highContrast: 'yes',
          reducedMotion: true,
        }),
    });

    expect(loadedBadA11y).toEqual({
      ...DEFAULT_PREFERENCES,
      fontScale: 'normal',
      highContrast: false,
      reducedMotion: true,
    });
  });

  it('round-trips and clears full preferences including accessibility controls', () => {
    const store = new Map<string, string>();
    const mockStorage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, val: string) => {
        store.set(key, val);
      },
      removeItem: (key: string) => {
        store.delete(key);
      },
    };

    const custom = {
      viewMode: 'list' as const,
      theme: 'dark' as const,
      favoriteIds: ['mom-70-party'],
      sortBy: 'name' as const,
      fontScale: 'xlarge' as const,
      highContrast: true,
      reducedMotion: true,
    };

    savePreferences(custom, mockStorage);
    expect(loadPreferences(mockStorage)).toEqual(custom);

    clearPreferences(mockStorage);
    expect(store.has(STORAGE_KEY)).toBe(false);
    expect(loadPreferences(mockStorage)).toEqual(DEFAULT_PREFERENCES);
  });
});
