import type { AppEntry, AppStatus } from '../types/catalog';
import { canLaunchApp } from './catalogQuery';

export interface StatusBadgeInfo {
  label: string;
  className: string;
}

export function getStatusBadge(status: AppStatus): StatusBadgeInfo | null {
  switch (status) {
    case 'beta':
      return {
        label: 'בטא',
        className:
          'bg-amber-100 text-amber-900 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
      };
    case 'coming-soon':
      return {
        label: 'בקרוב',
        className:
          'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
      };
    case 'active':
    default:
      return null;
  }
}

export function getLaunchButtonLabel(app: AppEntry): string {
  if (!canLaunchApp(app)) return 'בקרוב';
  return app.status === 'coming-soon' ? 'תצוגה מקדימה' : 'פתח';
}
