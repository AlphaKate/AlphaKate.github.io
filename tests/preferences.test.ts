import { describe, expect, it } from 'vitest';
import { DEFAULT_PREFERENCES, loadPreferences, savePreferences } from '../src/utils/storage';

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
  });

  it('sanitizes invalid enum values while preserving valid fields and deduping favorites', () => {
    const loaded = loadPreferences({
      getItem: () =>
        JSON.stringify({
          viewMode: 'list',
          theme: 'invalid-theme',
          favoriteIds: ['doc-scanner', 123, 'doc-scanner', 'daily-process'],
          sortBy: 'updated',
        }),
    });

    expect(loaded).toEqual({
      viewMode: 'list',
      theme: 'light',
      favoriteIds: ['doc-scanner', 'daily-process'],
      sortBy: 'updated',
    });
  });

  it('round-trips valid preferences through storage', () => {
    const store = new Map<string, string>();
    const mockStorage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, val: string) => {
        store.set(key, val);
      },
    };

    const custom = {
      viewMode: 'list' as const,
      theme: 'dark' as const,
      favoriteIds: ['mom-70-party'],
      sortBy: 'name' as const,
    };

    savePreferences(custom, mockStorage);
    expect(loadPreferences(mockStorage)).toEqual(custom);
  });
});
