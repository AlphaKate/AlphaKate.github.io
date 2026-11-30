import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { AppGridView } from './components/AppGridView';
import { AppListView } from './components/AppListView';
import { EmptyState } from './components/EmptyState';
import { FilterBar } from './components/FilterBar';
import { LegalComplianceModal } from './components/LegalComplianceModal';
import { QuickLauncherPopover } from './components/QuickLauncherPopover';
import { TopBar } from './components/TopBar';
import { VersionModal } from './components/VersionModal';
import type { LegalTab } from './constants/legal';
import { formatHubVersion } from './constants/version';
import { useCatalog } from './hooks/useCatalog';
import { usePreferences } from './hooks/usePreferences';
import type { HostConfig } from './types/catalog';
import { filterAndSortApps, getHostCounts } from './utils/catalogQuery';

function LoadingSkeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      aria-label="טוען אפליקציות..."
    >
      {[0, 1, 2, 3].map((idx) => (
        <div
          key={idx}
          className="h-52 animate-pulse rounded-2xl border border-[#e0e3e7] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] p-5"
        >
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-[#e9eef6] dark:bg-[#282a2c]" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-2/3 rounded bg-[#e9eef6] dark:bg-[#282a2c]" />
              <div className="h-3 w-1/3 rounded bg-[#f0f4f9] dark:bg-[#2e3033]" />
            </div>
          </div>
          <div className="mt-5 space-y-2">
            <div className="h-3 w-full rounded bg-[#f0f4f9] dark:bg-[#2e3033]" />
            <div className="h-3 w-4/5 rounded bg-[#f0f4f9] dark:bg-[#2e3033]" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function App() {
  const { status, catalog, errorMessage, reload } = useCatalog();
  const {
    prefs,
    favoriteSet,
    setViewMode,
    toggleTheme,
    setSortBy,
    toggleFavorite,
    setFontScale,
    toggleHighContrast,
    toggleReducedMotion,
    resetAllPreferences,
  } = usePreferences();

  const [search, setSearch] = useState('');
  const [hostFilter, setHostFilter] = useState<string>('all');
  const [launcherOpen, setLauncherOpen] = useState(false);
  const [versionModalOpen, setVersionModalOpen] = useState(false);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<LegalTab>('accessibility');

  const searchInputRef = useRef<HTMLInputElement>(null);
  const launcherButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      event.preventDefault();
      searchInputRef.current?.focus();
    }
    document.addEventListener('keydown', handleShortcut);
    return () => document.removeEventListener('keydown', handleShortcut);
  }, []);

  const hosts = catalog?.hosts ?? [];
  const apps = catalog?.apps ?? [];

  const hostMap = useMemo(() => {
    const map = new Map<string, HostConfig>();
    for (const host of hosts) {
      map.set(host.id, host);
    }
    return map;
  }, [hosts]);

  const hostCounts = useMemo(() => getHostCounts(apps, hosts), [apps, hosts]);

  const favoritesCount = useMemo(
    () => apps.filter((app) => favoriteSet.has(app.id)).length,
    [apps, favoriteSet]
  );

  const visibleApps = useMemo(
    () =>
      filterAndSortApps(
        apps,
        hosts,
        {
          search,
          hostFilter,
          sortBy: prefs.sortBy,
        },
        favoriteSet
      ),
    [apps, hosts, search, hostFilter, prefs.sortBy, favoriteSet]
  );

  const selectedHost = hostMap.get(hostFilter);

  function resetFilters() {
    setSearch('');
    setHostFilter('all');
  }

  function openLegalTab(tab: LegalTab) {
    setLegalModalTab(tab);
    setLegalModalOpen(true);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#1a73e8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        דלג לתוכן הראשי
      </a>

      <TopBar
        search={search}
        onSearchChange={setSearch}
        searchInputRef={searchInputRef}
        viewMode={prefs.viewMode}
        onViewModeChange={setViewMode}
        theme={prefs.theme}
        onToggleTheme={toggleTheme}
        launcherOpen={launcherOpen}
        onToggleLauncher={() => setLauncherOpen((open) => !open)}
        launcherButtonRef={launcherButtonRef}
        onOpenVersionModal={() => setVersionModalOpen(true)}
        onOpenAccessibility={() => openLegalTab('accessibility')}
      />

      <QuickLauncherPopover
        open={launcherOpen}
        onClose={() => setLauncherOpen(false)}
        anchorRef={launcherButtonRef}
        apps={apps}
        favoriteSet={favoriteSet}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 focus:outline-none sm:px-6"
      >
        {status === 'loading' && <LoadingSkeleton />}

        {status === 'error' && (
          <div className="mx-auto max-w-lg rounded-2xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#1e1f20] p-6 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
              לא ניתן לטעון את קטלוג האפליקציות
            </h2>
            <p className="mt-2 text-sm text-[#5f6368] dark:text-[#9aa0a6]">
              {errorMessage}
            </p>
            <button
              type="button"
              onClick={reload}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1a73e8] px-5 py-2 text-sm font-medium text-white hover:bg-[#1557b0] dark:bg-[#8ab4f8] dark:text-[#062e6f] transition-colors"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>נסה שוב</span>
            </button>
          </div>
        )}

        {status === 'ready' && catalog && (
          <div className="space-y-5">
            <FilterBar
              hosts={hosts}
              hostCounts={hostCounts}
              totalApps={apps.length}
              favoritesCount={favoritesCount}
              hostFilter={hostFilter}
              onHostFilterChange={setHostFilter}
              sortBy={prefs.sortBy}
              onSortChange={setSortBy}
            />

            <p className="sr-only" role="status" aria-live="polite">
              מוצגות {visibleApps.length} אפליקציות מתוך {apps.length}
            </p>

            {visibleApps.length === 0 ? (
              <EmptyState
                hostFilter={hostFilter}
                search={search}
                selectedHost={selectedHost}
                onResetFilters={resetFilters}
              />
            ) : prefs.viewMode === 'grid' ? (
              <AppGridView
                apps={visibleApps}
                hostMap={hostMap}
                favoriteSet={favoriteSet}
                onToggleFavorite={toggleFavorite}
              />
            ) : (
              <AppListView
                apps={visibleApps}
                hostMap={hostMap}
                favoriteSet={favoriteSet}
                onToggleFavorite={toggleFavorite}
              />
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-[#e0e3e7]/80 dark:border-[#2e3033] py-4 text-xs text-[#5f6368] dark:text-[#9aa0a6]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span>AlphaKate Apps Hub</span>
            <span>·</span>
            <button
              type="button"
              onClick={() => setVersionModalOpen(true)}
              dir="ltr"
              className="font-mono font-medium text-[#0b57d0] dark:text-[#a8c7fa] hover:underline"
            >
              {formatHubVersion()}
            </button>
            <span>·</span>
            <span dir="ltr">© 2026 AlphaKate · MIT</span>
          </div>

          <nav aria-label="קישורי נגישות, פרטיות ומשפטי" className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openLegalTab('accessibility')}
              className="font-medium hover:text-[#0b57d0] dark:hover:text-[#a8c7fa] hover:underline"
            >
              הצהרת נגישות
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => openLegalTab('privacy')}
              className="font-medium hover:text-[#0b57d0] dark:hover:text-[#a8c7fa] hover:underline"
            >
              פרטיות
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => openLegalTab('security')}
              className="font-medium hover:text-[#0b57d0] dark:hover:text-[#a8c7fa] hover:underline"
            >
              אבטחה
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => openLegalTab('opensource')}
              className="font-medium hover:text-[#0b57d0] dark:hover:text-[#a8c7fa] hover:underline"
            >
              קוד פתוח ותנאי שימוש
            </button>
          </nav>

          {catalog && (
            <div className="flex items-center gap-2">
              <span>{apps.length} אפליקציות בקטלוג</span>
              <span>·</span>
              <span>
                עדכון אחרון:{' '}
                <span dir="ltr" className="font-mono">
                  {catalog.updatedAt}
                </span>
              </span>
            </div>
          )}
        </div>
      </footer>

      <VersionModal
        open={versionModalOpen}
        onClose={() => setVersionModalOpen(false)}
        catalogUpdatedAt={catalog?.updatedAt}
        appsCount={apps.length}
        hostsCount={hosts.length}
      />

      <LegalComplianceModal
        open={legalModalOpen}
        initialTab={legalModalTab}
        onClose={() => setLegalModalOpen(false)}
        fontScale={prefs.fontScale}
        onFontScaleChange={setFontScale}
        highContrast={prefs.highContrast}
        onToggleHighContrast={toggleHighContrast}
        reducedMotion={prefs.reducedMotion}
        onToggleReducedMotion={toggleReducedMotion}
        onResetLocalData={resetAllPreferences}
      />
    </div>
  );
}

export default App;
