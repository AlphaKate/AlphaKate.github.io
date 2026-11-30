import { useEffect } from 'react';
import { Layers, Tag, X } from 'lucide-react';
import { HUB_RELEASES, HUB_RELEASE_DATE, formatHubVersion } from '../constants/version';

interface VersionModalProps {
  open: boolean;
  onClose: () => void;
  catalogUpdatedAt?: string;
  appsCount: number;
  hostsCount: number;
}

export function VersionModal({
  open,
  onClose,
  catalogUpdatedAt,
  appsCount,
  hostsCount,
}: VersionModalProps) {
  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="version-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-[28px] border border-[#dadce0] dark:border-[#3c4043] bg-white dark:bg-[#1e1f20] p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#edf2fa] dark:bg-[#004a77] text-[#0b57d0] dark:text-[#c2e7ff]">
              <Tag className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="version-modal-title"
                className="text-lg font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]"
              >
                אודות וניהול גרסה
              </h2>
              <p className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">
                AlphaKate Apps Hub
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="סגור חלון גרסה"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5f6368] hover:bg-[#f0f4f9] dark:text-[#9aa0a6] dark:hover:bg-[#282a2c]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Summary Grid */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-[#f8fafd] dark:bg-[#131314] p-3 border border-[#e0e3e7] dark:border-[#2e3033]">
            <p className="text-[11px] text-[#5f6368] dark:text-[#9aa0a6]">גרסת דף הנחיתה</p>
            <p
              dir="ltr"
              className="mt-1 font-mono text-base font-bold text-[#0b57d0] dark:text-[#a8c7fa]"
            >
              {formatHubVersion()}
            </p>
          </div>
          <div className="rounded-2xl bg-[#f8fafd] dark:bg-[#131314] p-3 border border-[#e0e3e7] dark:border-[#2e3033]">
            <p className="text-[11px] text-[#5f6368] dark:text-[#9aa0a6]">תאריך שחרור</p>
            <p dir="ltr" className="mt-1 font-mono text-sm font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
              {HUB_RELEASE_DATE}
            </p>
          </div>
          <div className="col-span-2 rounded-2xl bg-[#f8fafd] dark:bg-[#131314] p-3 border border-[#e0e3e7] dark:border-[#2e3033] sm:col-span-1">
            <p className="text-[11px] text-[#5f6368] dark:text-[#9aa0a6]">בקטלוג</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#1f1f1f] dark:text-[#e3e3e3]">
              <Layers className="h-3.5 w-3.5 text-[#1a73e8]" aria-hidden="true" />
              <span>
                {appsCount} אפליקציות · {hostsCount} שרתים
              </span>
            </p>
          </div>
        </div>

        {catalogUpdatedAt && (
          <p className="mt-3 text-xs text-[#5f6368] dark:text-[#9aa0a6]">
            עדכון קטלוג אחרון (<code dir="ltr">public/apps.json</code>):{' '}
            <span dir="ltr" className="font-mono font-medium">
              {catalogUpdatedAt}
            </span>
          </p>
        )}

        {/* Release Notes */}
        <div className="mt-5">
          <h3 className="text-xs font-semibold text-[#5f6368] dark:text-[#9aa0a6]">
            היסטוריית גרסאות
          </h3>
          <div className="mt-2.5 max-h-56 space-y-3 overflow-y-auto pl-1">
            {HUB_RELEASES.map((release) => (
              <div
                key={release.version}
                className="rounded-2xl border border-[#e0e3e7] dark:border-[#3c4043] bg-[#f8fafd] dark:bg-[#131314] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    dir="ltr"
                    className="rounded-md bg-[#edf2fa] dark:bg-[#282a2c] px-2 py-0.5 font-mono text-xs font-semibold text-[#0b57d0] dark:text-[#a8c7fa]"
                  >
                    v{release.version}
                  </span>
                  <span dir="ltr" className="font-mono text-xs text-[#5f6368] dark:text-[#9aa0a6]">
                    {release.date}
                  </span>
                </div>
                <ul className="mt-2.5 list-disc space-y-1 pr-4 text-xs leading-5 text-[#444746] dark:text-[#c4c7c5]">
                  {release.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#1a73e8] px-5 py-2 text-sm font-medium text-white hover:bg-[#1557b0] dark:bg-[#8ab4f8] dark:text-[#062e6f] dark:hover:bg-[#a8c7fa] transition-colors"
          >
            סגור
          </button>
        </div>
      </div>
    </div>
  );
}
