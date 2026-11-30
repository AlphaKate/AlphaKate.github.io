import { useEffect, useRef, type RefObject } from 'react';
import { Star } from 'lucide-react';
import type { AppEntry } from '../types/catalog';
import { getQuickLauncherApps } from '../utils/catalogQuery';
import { AppIcon } from './AppIcon';

interface QuickLauncherPopoverProps {
  open: boolean;
  onClose: () => void;
  anchorRef: RefObject<HTMLButtonElement>;
  apps: AppEntry[];
  favoriteSet: ReadonlySet<string>;
}

export function QuickLauncherPopover({
  open,
  onClose,
  anchorRef,
  apps,
  favoriteSet,
}: QuickLauncherPopoverProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
        anchorRef.current?.focus();
      }
    }

    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        panelRef.current?.contains(target) ||
        anchorRef.current?.contains(target)
      ) {
        return;
      }
      onClose();
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open, onClose, anchorRef]);

  if (!open) return null;

  const launchableApps = getQuickLauncherApps(apps, favoriteSet);

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label="תפריט אפליקציות מהיר"
      className="fixed left-4 top-16 z-50 w-[min(22rem,calc(100vw-2rem))] rounded-[28px] border border-[#dadce0] dark:border-[#3c4043] bg-[#e9eef6] dark:bg-[#282a2c] p-2.5 shadow-2xl sm:left-6"
    >
      <div className="rounded-[22px] bg-white dark:bg-[#1e1f20] p-3">
        <div className="mb-2.5 flex items-center justify-between px-1">
          <span className="text-xs font-semibold text-[#5f6368] dark:text-[#9aa0a6]">
            פתיחה מהירה
          </span>
          <span className="text-[11px] text-[#5f6368] dark:text-[#9aa0a6]">
            {launchableApps.length} אפליקציות
          </span>
        </div>

        {launchableApps.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#5f6368] dark:text-[#9aa0a6]">
            אין כרגע אפליקציות זמינות לפתיחה.
          </p>
        ) : (
          <div className="grid max-h-[22rem] grid-cols-3 gap-2 overflow-y-auto">
            {launchableApps.map((app) => {
              const isFavorite = favoriteSet.has(app.id);
              return (
                <a
                  key={app.id}
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => window.setTimeout(onClose, 0)}
                  className="group relative flex flex-col items-center rounded-2xl p-2.5 text-center transition-colors hover:bg-[#edf2fa] dark:hover:bg-[#282a2c]"
                >
                  {isFavorite && (
                    <Star
                      className="absolute right-2 top-2 h-3 w-3 fill-amber-400 text-amber-500"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl transition-transform group-hover:scale-105"
                    style={{
                      backgroundColor: `${app.accentColor}1A`,
                      color: app.accentColor,
                    }}
                  >
                    <AppIcon name={app.icon} className="h-6 w-6" />
                  </span>
                  <span className="mt-2 line-clamp-2 text-xs font-medium text-[#1f1f1f] dark:text-[#e3e3e3]">
                    {app.name}
                  </span>
                  <span
                    dir="ltr"
                    className="mt-1 rounded bg-[#f0f4f9] dark:bg-[#2e3033] px-1.5 py-0.5 font-mono text-[10px] text-[#5f6368] dark:text-[#9aa0a6]"
                  >
                    {app.version}
                  </span>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
