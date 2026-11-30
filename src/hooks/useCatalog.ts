import { useCallback, useEffect, useState } from 'react';
import type { AppsCatalog } from '../types/catalog';
import { validateCatalog } from '../utils/catalogValidator';

export type CatalogLoadStatus = 'loading' | 'ready' | 'error';

export interface UseCatalogResult {
  status: CatalogLoadStatus;
  catalog: AppsCatalog | null;
  errorMessage: string | null;
  reload: () => void;
}

export function useCatalog(): UseCatalogResult {
  const [status, setStatus] = useState<CatalogLoadStatus>('loading');
  const [catalog, setCatalog] = useState<AppsCatalog | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  const reload = useCallback(() => {
    setReloadNonce((n) => n + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setErrorMessage(null);

    async function fetchCatalog() {
      try {
        const response = await fetch('./apps.json', {
          cache: 'no-cache',
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status} בטעינת apps.json`);
        }

        const raw: unknown = await response.json();
        const validated = validateCatalog(raw);
        if (!validated.ok) {
          throw new Error(`קובץ הקטלוג אינו תקין: ${validated.errors[0] ?? 'שגיאת סכמה'}`);
        }

        setCatalog(validated.data);
        setStatus('ready');
      } catch (err) {
        if (controller.signal.aborted) return;
        const message = err instanceof Error ? err.message : 'שגיאה לא צפויה בטעינת הקטלוג';
        setErrorMessage(message);
        setStatus('error');
      }
    }

    void fetchCatalog();
    return () => controller.abort();
  }, [reloadNonce]);

  return { status, catalog, errorMessage, reload };
}
