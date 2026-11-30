import { Code2, ExternalLink, Star } from 'lucide-react';
import type { AppEntry, HostConfig } from '../types/catalog';
import { getLaunchButtonLabel, getStatusBadge } from '../utils/appPresentation';
import { canLaunchApp } from '../utils/catalogQuery';
import { AppIcon } from './AppIcon';

interface AppGridViewProps {
  apps: AppEntry[];
  hostMap: ReadonlyMap<string, HostConfig>;
  favoriteSet: ReadonlySet<string>;
  onToggleFavorite: (appId: string) => void;
}

export function AppGridView({
  apps,
  hostMap,
  favoriteSet,
  onToggleFavorite,
}: AppGridViewProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {apps.map((app) => {
        const host = hostMap.get(app.hostId);
        const isFavorite = favoriteSet.has(app.id);
        const launchable = canLaunchApp(app);
        const statusBadge = getStatusBadge(app.status);
        const launchLabel = getLaunchButtonLabel(app);

        return (
          <article
            key={app.id}
            className="group flex flex-col justify-between rounded-2xl border border-[#e0e3e7] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c2e7ff] dark:hover:border-[#4b5056] hover:shadow-md"
          >
            <div>
              {/* Card Header: Icon + Title + Star */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: `${app.accentColor}1A`,
                      color: app.accentColor,
                    }}
                  >
                    <AppIcon name={app.icon} className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h2 className="truncate text-base font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
                        {app.name}
                      </h2>
                      {statusBadge && (
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${statusBadge.className}`}
                        >
                          {statusBadge.label}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-[#5f6368] dark:text-[#9aa0a6]">
                      {app.category}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(app.id)}
                  aria-pressed={isFavorite}
                  aria-label={isFavorite ? `הסר את ${app.name} מהמועדפים` : `הוסף את ${app.name} למועדפים`}
                  title={isFavorite ? 'הסר ממועדפים' : 'הוסף למועדפים'}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#5f6368] hover:bg-[#f0f4f9] dark:text-[#9aa0a6] dark:hover:bg-[#282a2c] transition-colors"
                >
                  <Star
                    className={`h-4 w-4 ${
                      isFavorite ? 'fill-amber-400 text-amber-500' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Description */}
              <p className="mt-3.5 line-clamp-2 min-h-[2.5rem] text-sm leading-5 text-[#444746] dark:text-[#c4c7c5]">
                {app.subtitle}
              </p>

              {/* Metadata Pills: Version (LTR) + Host Badge */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span
                  dir="ltr"
                  title="גרסת האפליקציה"
                  className="inline-flex items-center rounded-md bg-[#edf2fa] dark:bg-[#282a2c] px-2 py-0.5 font-mono text-xs font-medium text-[#0b57d0] dark:text-[#a8c7fa]"
                >
                  {app.version}
                </span>

                {host && (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#e0e3e7] dark:border-[#3c4043] bg-[#f8fafd] dark:bg-[#131314] px-2 py-0.5 text-xs text-[#444746] dark:text-[#c4c7c5]">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: host.color }}
                      aria-hidden="true"
                    />
                    <span>{host.label}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Card Footer: Updated Date + Actions */}
            <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#f0f4f9] dark:border-[#2e3033] pt-3.5">
              <span
                dir="ltr"
                className="font-mono text-[11px] text-[#5f6368] dark:text-[#9aa0a6]"
                title="תאריך עדכון אחרון"
              >
                {app.updatedAt}
              </span>

              <div className="flex items-center gap-1.5">
                {app.repoUrl && (
                  <a
                    href={app.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`קוד מקור ב-GitHub עבור ${app.name}`}
                    title="צפייה בקוד ב-GitHub"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5f6368] hover:bg-[#f0f4f9] hover:text-[#1f1f1f] dark:text-[#9aa0a6] dark:hover:bg-[#282a2c] dark:hover:text-[#e3e3e3] transition-colors"
                  >
                    <Code2 className="h-4 w-4" />
                  </a>
                )}

                {launchable && app.url ? (
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1a73e8] px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-[#1557b0] dark:bg-[#8ab4f8] dark:text-[#062e6f] dark:hover:bg-[#a8c7fa] transition-colors"
                  >
                    <span>{launchLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex cursor-not-allowed items-center rounded-full bg-[#e9eef6] dark:bg-[#282a2c] px-4 py-1.5 text-xs font-medium text-[#747775] dark:text-[#8e918f]"
                  >
                    {launchLabel}
                  </button>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
