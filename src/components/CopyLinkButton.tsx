import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyTextToClipboard } from '../utils/clipboard';

interface CopyLinkButtonProps {
  url: string;
  appName: string;
}

type CopyState = 'idle' | 'copied' | 'error';

export function CopyLinkButton({ url, appName }: CopyLinkButtonProps) {
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }

    const ok = await copyTextToClipboard(url);
    setCopyState(ok ? 'copied' : 'error');

    resetTimerRef.current = window.setTimeout(() => {
      setCopyState('idle');
      resetTimerRef.current = null;
    }, 2000);
  }

  return (
    <>
      {copyState === 'copied' ? (
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`הקישור של ${appName} הועתק ללוח`}
          title="הועתק ללוח"
          className="inline-flex items-center gap-1 rounded-full border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 transition-colors"
        >
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>הועתק</span>
        </button>
      ) : copyState === 'error' ? (
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`שגיאה בהעתקת קישור של ${appName}`}
          title="לא ניתן להעתיק ללוח"
          className="inline-flex items-center rounded-full border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/50 px-2.5 py-1 text-xs font-semibold text-red-700 dark:text-red-300 transition-colors"
        >
          <span>שגיאה</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`העתק קישור של ${appName}`}
          title="העתק קישור"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e0e3e7] dark:border-[#3c4043] text-[#444746] dark:text-[#c4c7c5] hover:border-[#1a73e8] hover:text-[#0b57d0] dark:hover:border-[#8ab4f8] dark:hover:text-[#a8c7fa] transition-colors"
        >
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
      <span className="sr-only" role="status" aria-live="polite">
        {copyState === 'copied'
          ? `הקישור של ${appName} הועתק ללוח`
          : copyState === 'error'
            ? `לא ניתן היה להעתיק את הקישור של ${appName}`
            : ''}
      </span>
    </>
  );
}
