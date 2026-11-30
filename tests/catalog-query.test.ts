import { describe, expect, it } from 'vitest';
import type { AppEntry, HostConfig } from '../src/types/catalog';
import {
  canLaunchApp,
  filterAndSortApps,
  getHostCounts,
  getQuickLauncherApps,
} from '../src/utils/catalogQuery';

const HOSTS: HostConfig[] = [
  { id: 'github-pages', label: 'GitHub Pages', color: '#1a73e8' },
  { id: 'external', label: 'שרת חיצוני', color: '#188038' },
];

const APPS: AppEntry[] = [
  {
    id: 'doc-scanner',
    name: 'DocScanner Web',
    subtitle: 'סורק מסמכים פרטי',
    url: 'https://alphakate.github.io/DocScannerWeb/',
    hostId: 'github-pages',
    version: '1.6.0',
    status: 'active',
    category: 'כלים',
    icon: 'scan-text',
    accentColor: '#1a73e8',
    updatedAt: '2026-11-23',
  },
  {
    id: 'daily-process',
    name: 'יומי & התפתחות',
    subtitle: 'תכנון יום ויעדים',
    url: 'https://alphakate.github.io/daily-process/',
    hostId: 'github-pages',
    version: 'v1.7.1',
    status: 'active',
    category: 'פרודוקטיביות',
    icon: 'check-circle-2',
    accentColor: '#188038',
    updatedAt: '2026-11-30',
  },
  {
    id: 'coming-no-url',
    name: 'סטודיו שיווק',
    subtitle: 'שרת פרטי עתידי',
    hostId: 'external',
    version: '0.1.0',
    status: 'coming-soon',
    category: 'שיווק',
    icon: 'megaphone',
    accentColor: '#9334e6',
    updatedAt: '2026-11-28',
  },
  {
    id: 'coming-with-url',
    name: 'תצוגה מקדימה',
    subtitle: 'שרת בדיקות חיצוני',
    url: 'https://preview.example.com',
    hostId: 'external',
    version: '0.2.0',
    status: 'coming-soon',
    category: 'בדיקות',
    icon: 'server',
    accentColor: '#e37400',
    updatedAt: '2026-11-29',
  },
];

describe('catalog query and launcher helpers', () => {
  it('canLaunchApp allows apps with valid url and excludes coming-soon without url', () => {
    expect(canLaunchApp(APPS[0])).toBe(true);
    expect(canLaunchApp(APPS[2])).toBe(false);
    expect(canLaunchApp(APPS[3])).toBe(true);
  });

  it('getQuickLauncherApps excludes unlaunchable coming-soon apps and places favorites first', () => {
    const launcher = getQuickLauncherApps(APPS, new Set(['coming-with-url']));
    expect(launcher.map((a) => a.id)).toEqual(['coming-with-url', 'doc-scanner', 'daily-process']);
  });

  it('getHostCounts computes counts for all hosts including zero-app hosts', () => {
    const counts = getHostCounts(APPS.slice(0, 2), HOSTS);
    expect(counts).toEqual({ 'github-pages': 2, external: 0 });
  });

  it('filters by search across Hebrew, English, version, and host label', () => {
    const byVersion = filterAndSortApps(
      APPS,
      HOSTS,
      { search: 'v1.7.1', hostFilter: 'all', sortBy: 'default' },
      new Set()
    );
    expect(byVersion.map((a) => a.id)).toEqual(['daily-process']);

    const byHostLabel = filterAndSortApps(
      APPS,
      HOSTS,
      { search: 'חיצוני', hostFilter: 'all', sortBy: 'default' },
      new Set()
    );
    expect(byHostLabel.map((a) => a.id)).toEqual(['coming-no-url', 'coming-with-url']);
  });

  it('filters by hostFilter (all, favorites, hostId) and sorts accurately', () => {
    const favsOnly = filterAndSortApps(
      APPS,
      HOSTS,
      { search: '', hostFilter: 'favorites', sortBy: 'default' },
      new Set(['daily-process'])
    );
    expect(favsOnly.map((a) => a.id)).toEqual(['daily-process']);

    const externalOnly = filterAndSortApps(
      APPS,
      HOSTS,
      { search: '', hostFilter: 'external', sortBy: 'default' },
      new Set()
    );
    expect(externalOnly.map((a) => a.id)).toEqual(['coming-no-url', 'coming-with-url']);

    const byUpdatedDesc = filterAndSortApps(
      APPS,
      HOSTS,
      { search: '', hostFilter: 'all', sortBy: 'updated' },
      new Set()
    );
    expect(byUpdatedDesc.map((a) => a.id)).toEqual([
      'daily-process',
      'coming-with-url',
      'coming-no-url',
      'doc-scanner',
    ]);

    const byHost = filterAndSortApps(
      APPS,
      HOSTS,
      { search: '', hostFilter: 'all', sortBy: 'host' },
      new Set()
    );
    expect(byHost.map((a) => a.hostId)).toEqual([
      'external',
      'external',
      'github-pages',
      'github-pages',
    ]);

    const byName = filterAndSortApps(
      APPS,
      HOSTS,
      { search: '', hostFilter: 'all', sortBy: 'name' },
      new Set()
    );
    expect(byName.map((a) => a.id)).toEqual([
      'daily-process',
      'coming-no-url',
      'coming-with-url',
      'doc-scanner',
    ]);
  });
});
