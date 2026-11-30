import type { AppEntry, FilterState, HostConfig } from '../types/catalog';
import { isSafeHttpUrl } from './catalogValidator';

export function canLaunchApp(app: AppEntry): boolean {
  return Boolean(app.url && isSafeHttpUrl(app.url));
}

export function getQuickLauncherApps(
  apps: AppEntry[],
  favoriteIds: ReadonlySet<string>
): AppEntry[] {
  const launchable = apps.filter(canLaunchApp);
  const favorites = launchable.filter((app) => favoriteIds.has(app.id));
  const others = launchable.filter((app) => !favoriteIds.has(app.id));
  return [...favorites, ...others];
}

export function getHostCounts(apps: AppEntry[], hosts: HostConfig[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const host of hosts) {
    counts[host.id] = 0;
  }
  for (const app of apps) {
    counts[app.hostId] = (counts[app.hostId] ?? 0) + 1;
  }
  return counts;
}

export function filterAndSortApps(
  apps: AppEntry[],
  hosts: HostConfig[],
  query: FilterState,
  favoriteIds: ReadonlySet<string>
): AppEntry[] {
  const hostMap = new Map(hosts.map((host) => [host.id, host]));
  const needle = query.search.trim().toLowerCase();

  const filtered = apps.filter((app) => {
    if (query.hostFilter === 'favorites' && !favoriteIds.has(app.id)) {
      return false;
    }
    if (
      query.hostFilter !== 'all' &&
      query.hostFilter !== 'favorites' &&
      app.hostId !== query.hostFilter
    ) {
      return false;
    }

    if (!needle) return true;

    const hostLabel = hostMap.get(app.hostId)?.label ?? '';
    const searchable = [app.name, app.subtitle, app.version, app.category, hostLabel]
      .join(' ')
      .toLowerCase();
    return searchable.includes(needle);
  });

  if (query.sortBy === 'default') {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    switch (query.sortBy) {
      case 'name':
        return a.name.localeCompare(b.name, 'he');
      case 'updated':
        return b.updatedAt.localeCompare(a.updatedAt);
      case 'host': {
        const labelA = hostMap.get(a.hostId)?.label ?? a.hostId;
        const labelB = hostMap.get(b.hostId)?.label ?? b.hostId;
        const hostCmp = labelA.localeCompare(labelB, 'he');
        return hostCmp !== 0 ? hostCmp : a.name.localeCompare(b.name, 'he');
      }
      default:
        return 0;
    }
  });
}
