import type { RefObject } from 'react';
import { Accessibility, Grip, LayoutGrid, List, Moon, Search, Sun, X } from 'lucide-react';
import { formatHubVersion } from '../constants/version';
import type { ThemeMode, ViewMode } from '../types/catalog';

interface TopBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  searchInputRef: RefObject<HTMLInputElement>;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  launcherOpen: boolean;
  onToggleLauncher: () => void;
  launcherButtonRef: RefObject<HTMLButtonElement>;
  onOpenVersionModal: () => void;
  onOpenAccessibility: () => void;
}

function HubBrandMark() {
  return (
    <span
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#dfe3e8] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] shadow-sm"
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6">
        <circle cx="5" cy="5" r="2.1" fill="#4285F4" />
        <circle cx="12" cy="5" r="2.1" fill="#EA4335" />
        <circle cx="19" cy="5" r="2.1" fill="#FBBC04" />
        <circle cx="5" cy="12" r="2.1" fill="#34A853" />
        <circle cx="12" cy="12" r="2.1" fill="#4285F4" />
        <circle cx="19" cy="12" r="2.1" fill="#EA4335" />
        <circle cx="5" cy="19" r="2.1" fill="#FBBC04" />
        <circle cx="12" cy="19" r="2.1" fill="#34A853" />
        <circle cx="19" cy="19" r="2.1" fill="#4285F4" />
      </svg>
    </span>
  );
}

export function TopBar({
  search,
  onSearchChange,
  searchInputRef,
  viewMode,
  onViewModeChange,
  theme,
  onToggleTheme,
  launcherOpen,
  onToggleLauncher,
  launcherButtonRef,
  onOpenVersionModal,
  onOpenAccessibility,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#e0e3e7]/80 dark:border-[#2e3033] bg-[#f8fafd]/95 dark:bg-[#131314]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <HubBrandMark />
          <div className="leading-tight">
            <h1 className="text-lg font-semibold tracking-tight text-[#1f1f1f] dark:text-[#e3e3e3] sm:text-xl">
              האפליקציות שלי
            </h1>
            <p className="text-xs text-[#5f6368] dark:text-[#9aa0a6]" dir="ltr">
              AlphaKate Apps Hub
            </p>
          </div>
        </div>

        {/* Google Search Pill */}
        <div className="order-3 w-full md:order-2 md:max-w-md md:flex-1">
          <div className="relative flex items-center">
            <Search
              className="pointer-events-none absolute right-3.5 h-4 w-4 text-[#5f6368] dark:text-[#9aa0a6]"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="חיפוש לפי שם, גרסה, שרת או קטגוריה..."
              aria-label="חיפוש אפליקציות"
              className="w-full rounded-full border border-transparent bg-[#e9eef6] dark:bg-[#282a2c] py-2.5 pr-10 pl-10 text-sm text-[#1f1f1f] dark:text-[#e3e3e3] placeholder-[#5f6368] dark:placeholder-[#9aa0a6] transition-all focus:border-[#c2e7ff] dark:focus:border-[#8ab4f8] focus:bg-white dark:focus:bg-[#303134] focus:shadow-md focus:outline-none"
            />
            {search ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="נקה חיפוש"
                className="absolute left-2.5 inline-flex h-6 w-6 items-center justify-center rounded-full text-[#5f6368] hover:bg-black/5 dark:text-[#9aa0a6] dark:hover:bg-white/10"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd
                className="pointer-events-none absolute left-3 hidden rounded border border-[#c4c7c5] dark:border-[#5f6368] px-1.5 py-0.5 font-mono text-[11px] text-[#5f6368] dark:text-[#9aa0a6] sm:inline-block"
                dir="ltr"
                title="לחצי / לחיפוש מהיר"
              >
                /
              </kbd>
            )}
          </div>
        </div>

        {/* Controls: View Switcher + 9-dot Launcher + Theme + Version */}
        <div className="order-2 flex items-center gap-1.5 sm:gap-2 md:order-3">
          {/* Segmented Grid / List View Switcher */}
          <div
            role="group"
            aria-label="בחירת תצוגה"
            className="inline-flex items-center rounded-full border border-[#c4c7c5] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] p-0.5"
          >
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-pressed={viewMode === 'grid'}
              title="תצוגת רשת"
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#c2e7ff] text-[#001d35] dark:bg-[#004a77] dark:text-[#c2e7ff]'
                  : 'text-[#444746] hover:bg-[#f0f4f9] dark:text-[#c4c7c5] dark:hover:bg-[#282a2c]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">רשת</span>
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('list')}
              aria-pressed={viewMode === 'list'}
              title="תצוגת רשימה"
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'list'
                  ? 'bg-[#c2e7ff] text-[#001d35] dark:bg-[#004a77] dark:text-[#c2e7ff]'
                  : 'text-[#444746] hover:bg-[#f0f4f9] dark:text-[#c4c7c5] dark:hover:bg-[#282a2c]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">רשימה</span>
            </button>
          </div>

          {/* 9-Dot Google Launcher Trigger */}
          <button
            ref={launcherButtonRef}
            type="button"
            onClick={onToggleLauncher}
            aria-expanded={launcherOpen}
            aria-haspopup="dialog"
            aria-label="תפריט אפליקציות מהיר (9 נקודות)"
            title="פתיחה מהירה — 9 נקודות"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              launcherOpen
                ? 'bg-[#c2e7ff] text-[#001d35] dark:bg-[#004a77] dark:text-[#c2e7ff]'
                : 'text-[#444746] hover:bg-[#e9eef6] dark:text-[#c4c7c5] dark:hover:bg-[#282a2c]'
            }`}
          >
            <Grip className="h-5 w-5" />
          </button>

          {/* Accessibility Controls & Statement */}
          <button
            type="button"
            onClick={onOpenAccessibility}
            aria-label="הצהרת נגישות והתאמות תצוגה"
            title="נגישות"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#444746] hover:bg-[#e9eef6] dark:text-[#c4c7c5] dark:hover:bg-[#282a2c] transition-colors"
          >
            <Accessibility className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'מעבר למצב בהיר' : 'מעבר למצב כהה'}
            title={theme === 'dark' ? 'מצב בהיר' : 'מצב כהה'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#444746] hover:bg-[#e9eef6] dark:text-[#c4c7c5] dark:hover:bg-[#282a2c] transition-colors"
          >
            {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          {/* Hub Version Badge */}
          <button
            type="button"
            onClick={onOpenVersionModal}
            dir="ltr"
            title="אודות והיסטוריית גרסאות של דף הנחיתה"
            className="inline-flex items-center gap-1 rounded-full border border-[#d3e3fd] dark:border-[#3c4043] bg-[#edf2fa] dark:bg-[#282a2c] px-2.5 py-1 font-mono text-xs font-semibold text-[#0b57d0] dark:text-[#a8c7fa] hover:bg-[#d3e3fd] dark:hover:bg-[#303134] transition-colors"
          >
            <span>{formatHubVersion()}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
