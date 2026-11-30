export type AppStatus = 'active' | 'beta' | 'coming-soon';
export type ViewMode = 'grid' | 'list';
export type ThemeMode = 'light' | 'dark';
export type SortOption = 'default' | 'name' | 'updated' | 'host';
export type FontScale = 'normal' | 'large' | 'xlarge';

export interface HostConfig {
  id: string;
  label: string;
  color: string;
  description?: string;
}

export interface AppEntry {
  id: string;
  name: string;
  subtitle: string;
  url?: string;
  repoUrl?: string;
  hostId: string;
  version: string;
  status: AppStatus;
  category: string;
  icon: string;
  accentColor: string;
  updatedAt: string;
}

export interface AppsCatalog {
  schemaVersion: 1;
  updatedAt: string;
  hosts: HostConfig[];
  apps: AppEntry[];
}

export interface FilterState {
  search: string;
  hostFilter: 'all' | 'favorites' | string;
  sortBy: SortOption;
}
