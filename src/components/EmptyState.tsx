import { SearchX, Server, Star } from 'lucide-react';
import type { HostConfig } from '../types/catalog';

interface EmptyStateProps {
  hostFilter: string;
  search: string;
  selectedHost?: HostConfig;
  onResetFilters: () => void;
}

export function EmptyState({
  hostFilter,
  search,
  selectedHost,
  onResetFilters,
}: EmptyStateProps) {
  if (selectedHost && !search.trim()) {
    return (
      <div className="rounded-2xl border border-dashed border-[#c4c7c5] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8f5e9] dark:bg-[#1b3a24] text-[#188038] dark:text-[#81c995]">
          <Server className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
          אין עדיין אפליקציות תחת &quot;{selectedHost.label}&quot;
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#5f6368] dark:text-[#9aa0a6]">
          השרת הזה כבר מוגדר ומוכן לשלב הבא. כדי להציג כאן אפליקציה משרת חיצוני, הוסיפי רשומה חדשה בקובץ{' '}
          <code dir="ltr" className="rounded bg-[#f0f4f9] dark:bg-[#282a2c] px-1.5 py-0.5 font-mono text-xs">
            public/apps.json
          </code>{' '}
          עם <code dir="ltr" className="rounded bg-[#f0f4f9] dark:bg-[#282a2c] px-1.5 py-0.5 font-mono text-xs">hostId: &quot;{selectedHost.id}&quot;</code>.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 rounded-full border border-[#c4c7c5] dark:border-[#3c4043] px-4 py-1.5 text-sm font-medium text-[#1a73e8] dark:text-[#a8c7fa] hover:bg-[#edf2fa] dark:hover:bg-[#282a2c] transition-colors"
        >
          הצג את כל האפליקציות
        </button>
      </div>
    );
  }

  if (hostFilter === 'favorites' && !search.trim()) {
    return (
      <div className="rounded-2xl border border-dashed border-[#c4c7c5] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-500">
          <Star className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
          אין עדיין אפליקציות במועדפים
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#5f6368] dark:text-[#9aa0a6]">
          לחצי על סמל הכוכב בכרטיסיית אפליקציה כדי לנעוץ אותה כאן ובראש תפריט 9 הנקודות.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 rounded-full bg-[#1a73e8] px-4 py-1.5 text-sm font-medium text-white hover:bg-[#1557b0] dark:bg-[#8ab4f8] dark:text-[#062e6f] transition-colors"
        >
          חזרה לכל האפליקציות
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-dashed border-[#c4c7c5] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] p-8 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf2fa] dark:bg-[#282a2c] text-[#0b57d0] dark:text-[#a8c7fa]">
        <SearchX className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
        לא נמצאו אפליקציות תואמות
      </h2>
      <p className="mt-2 text-sm text-[#5f6368] dark:text-[#9aa0a6]">
        {search.trim()
          ? `לא נמצאה התאמה לחיפוש "${search.trim()}" תחת הסינון הנוכחי.`
          : 'נסי לבחור סינון אחר או להציג את כל האפליקציות.'}
      </p>
      <button
        type="button"
        onClick={onResetFilters}
        className="mt-5 rounded-full bg-[#1a73e8] px-4 py-1.5 text-sm font-medium text-white hover:bg-[#1557b0] dark:bg-[#8ab4f8] dark:text-[#062e6f] transition-colors"
      >
        נקה סינון
      </button>
    </div>
  );
}
