import { Code2, ExternalLink, Star } from 'lucide-react';
import type { AppEntry, HostConfig } from '../types/catalog';
import { getLaunchButtonLabel, getStatusBadge } from '../utils/appPresentation';
import { canLaunchApp } from '../utils/catalogQuery';
import { AppIcon } from './AppIcon';

interface AppListViewProps {
  apps: AppEntry[];
  hostMap: ReadonlyMap<string, HostConfig>;
  favoriteSet: ReadonlySet<string>;
  onToggleFavorite: (appId: string) => void;
}

export function AppListView({
  apps,
  hostMap,
  favoriteSet,
  onToggleFavorite,
}: AppListViewProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#e0e3e7] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20]">
      {/* Google Drive Style Header Row (Desktop) */}
      <div className="hidden md:grid md:grid-cols-12 md:items-center md:gap-4 border-b border-[#e0e3e7] dark:border-[#3c4043] bg-[#f8fafd] dark:bg-[#1a1b1d] px-5 py-3 text-xs font-semibold text-[#5f6368] dark:text-[#9aa0a6]">
        <div className="col-span-4">שם אפליקציה</div>
        <div className="col-span-2">גרסה</div>
        <div className="col-span-2">שרת מארח</div>
        <div className="col-span-2">קטגוריה ועדכון</div>
        <div className="col-span-2 text-left">פעולות</div>
      </div>

      <ul className="divide-y divide-[#f0f4f9] dark:divide-[#2e3033]">
        {apps.map((app) => {
          const host = hostMap.get(app.hostId);
          const isFavorite = favoriteSet.has(app.id);
          const launchable = canLaunchApp(app);
          const statusBadge = getStatusBadge(app.status);
          const launchLabel = getLaunchButtonLabel(app);

          return (
            <li
              key={app.id}
              className="grid grid-cols-1 gap-3 px-4 py-3.5 transition-colors hover:bg-[#f0f4f9]/70 dark:hover:bg-[#282a2c]/70 md:grid-cols-12 md:items-center md:gap-4 md:px-5"
            >
              {/* Name + Icon + Subtitle */}
              <div className="flex items-center gap-3.5 md:col-span-4 min-w-0">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: `${app.accentColor}1A`,
                    color: app.accentColor,
                  }}
                >
                  <AppIcon name={app.icon} className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="truncate text-sm font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
                      {app.name}
                    </span>
                    {statusBadge && (
                      <span
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusBadge.className}`}
                      >
                        {statusBadge.label}
                      </span>
                    )}
                  </div>
                  <p className="truncate text-xs text-[#5f6368] dark:text-[#9aa0a6]">
                    {app.subtitle}
                  </p>
                </div>
              </div>

              {/* Version + Host on mobile row, separate columns on desktop */}
              <div className="flex flex-wrap items-center gap-2 md:col-span-2">
                <span
                  dir="ltr"
                  className="inline-flex items-center rounded-md bg-[#edf2fa] dark:bg-[#282a2c] px-2 py-0.5 font-mono text-xs font-medium text-[#0b57d0] dark:text-[#a8c7fa]"
                >
                  {app.version}
                </span>
              </div>

              <div className="md:col-span-2">
                {host && (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#e0e3e7] dark:border-[#3c4043] bg-[#f8fafd] dark:bg-[#131314] px-2.5 py-0.5 text-xs text-[#444746] dark:text-[#c4c7c5]">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: host.color }}
                      aria-hidden="true"
                    />
                    <span>{host.label}</span>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs text-[#5f6368] dark:text-[#9aa0a6] md:col-span-2 md:flex-col md:items-start md:gap-0.5">
                <span>{app.category}</span>
                <span dir="ltr" className="font-mono text-[11px]">
                  {app.updatedAt}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-1.5 md:col-span-2">
                <button
                  type="button"
                  onClick={() => onToggleFavorite(app.id)}
                  aria-pressed={isFavorite}
                  aria-label={isFavorite ? `הסר את ${app.name} מהמועדפים` : `הוסף את ${app.name} למועדפים`}
                  title={isFavorite ? 'הסר ממועדפים' : 'הוסף למועדפים'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5f6368] hover:bg-black/5 dark:text-[#9aa0a6] dark:hover:bg-white/10 transition-colors"
                >
                  <Star
                    className={`h-4 w-4 ${
                      isFavorite ? 'fill-amber-400 text-amber-500' : ''
                    }`}
                  />
                </button>

                {app.repoUrl && (
                  <a
                    href={app.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`קוד מקור ב-GitHub עבור ${app.name}`}
                    title="צפייה בקוד ב-GitHub"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5f6368] hover:bg-black/5 hover:text-[#1f1f1f] dark:text-[#9aa0a6] dark:hover:bg-white/10 dark:hover:text-[#e3e3e3] transition-colors"
                  >
                    <Code2 className="h-4 w-4" />
                  </a>
                )}

                {launchable && app.url ? (
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#1a73e8] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1557b0] dark:bg-[#8ab4f8] dark:text-[#062e6f] dark:hover:bg-[#a8c7fa] transition-colors"
                  >
                    <span>{launchLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex cursor-not-allowed items-center rounded-full bg-[#e9eef6] dark:bg-[#282a2c] px-3.5 py-1.5 text-xs font-medium text-[#747775] dark:text-[#8e918f]"
                  >
                    {launchLabel}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
