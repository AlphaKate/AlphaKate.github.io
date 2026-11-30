import { ArrowUpDown, Star } from 'lucide-react';
import type { HostConfig, SortOption } from '../types/catalog';

interface FilterBarProps {
  hosts: HostConfig[];
  hostCounts: Record<string, number>;
  totalApps: number;
  favoritesCount: number;
  hostFilter: string;
  onHostFilterChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
}

export function FilterBar({
  hosts,
  hostCounts,
  totalApps,
  favoritesCount,
  hostFilter,
  onHostFilterChange,
  sortBy,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* Material 3 Filter Chips */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="סינון לפי שרת או מועדפים">
        <button
          type="button"
          role="tab"
          aria-selected={hostFilter === 'all'}
          onClick={() => onHostFilterChange('all')}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
            hostFilter === 'all'
              ? 'border-transparent bg-[#c2e7ff] text-[#001d35] dark:bg-[#004a77] dark:text-[#c2e7ff]'
              : 'border-[#c4c7c5] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] text-[#444746] dark:text-[#c4c7c5] hover:bg-[#f0f4f9] dark:hover:bg-[#282a2c]'
          }`}
        >
          <span>הכל</span>
          <span className="rounded-full bg-black/10 dark:bg-white/10 px-1.5 py-0.5 text-xs">
            {totalApps}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={hostFilter === 'favorites'}
          onClick={() => onHostFilterChange('favorites')}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
            hostFilter === 'favorites'
              ? 'border-transparent bg-[#c2e7ff] text-[#001d35] dark:bg-[#004a77] dark:text-[#c2e7ff]'
              : 'border-[#c4c7c5] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] text-[#444746] dark:text-[#c4c7c5] hover:bg-[#f0f4f9] dark:hover:bg-[#282a2c]'
          }`}
        >
          <Star
            className={`h-3.5 w-3.5 ${
              hostFilter === 'favorites' ? 'fill-amber-500 text-amber-600' : 'text-amber-500'
            }`}
          />
          <span>מועדפים</span>
          <span className="rounded-full bg-black/10 dark:bg-white/10 px-1.5 py-0.5 text-xs">
            {favoritesCount}
          </span>
        </button>

        {hosts.map((host) => {
          const isSelected = hostFilter === host.id;
          const count = hostCounts[host.id] ?? 0;
          return (
            <button
              key={host.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              title={host.description}
              onClick={() => onHostFilterChange(host.id)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                isSelected
                  ? 'border-transparent bg-[#c2e7ff] text-[#001d35] dark:bg-[#004a77] dark:text-[#c2e7ff]'
                  : 'border-[#c4c7c5] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] text-[#444746] dark:text-[#c4c7c5] hover:bg-[#f0f4f9] dark:hover:bg-[#282a2c]'
              }`}
            >
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: host.color }}
                aria-hidden="true"
              />
              <span>{host.label}</span>
              <span className="rounded-full bg-black/10 dark:bg-white/10 px-1.5 py-0.5 text-xs">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sort Selector */}
      <div className="flex items-center gap-2 self-start sm:self-auto">
        <ArrowUpDown className="h-4 w-4 text-[#5f6368] dark:text-[#9aa0a6]" aria-hidden="true" />
        <label htmlFor="sort-select" className="text-xs font-medium text-[#5f6368] dark:text-[#9aa0a6]">
          מיון:
        </label>
        <select
          id="sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="rounded-lg border border-[#c4c7c5] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] px-2.5 py-1.5 text-sm text-[#1f1f1f] dark:text-[#e3e3e3] focus:border-[#1a73e8] focus:outline-none"
        >
          <option value="default">סדר הקטלוג</option>
          <option value="name">שם (א&apos;-ת&apos;)</option>
          <option value="updated">עודכן לאחרונה</option>
          <option value="host">שרת הפעלה</option>
        </select>
      </div>
    </div>
  );
}
