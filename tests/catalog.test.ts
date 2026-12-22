import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { isSafeHttpUrl, validateCatalog } from '../src/utils/catalogValidator';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const CATALOG_PATH = path.join(ROOT_DIR, 'public/apps.json');

describe('public/apps.json catalog and validator', () => {
  it('validates the live public/apps.json file with all 6 GitHub Pages apps', () => {
    const raw = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
    const result = validateCatalog(raw);

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.data.schemaVersion).toBe(1);
    expect(result.data.hosts.map((h) => h.id)).toContain('github-pages');
    expect(result.data.hosts.map((h) => h.id)).toContain('external');
    expect(result.data.apps.length).toBe(6);

    const byId = new Map(result.data.apps.map((a) => [a.id, a]));
    expect(byId.get('doc-scanner')?.version).toBe('1.6.0');
    expect(byId.get('mom-70-party')?.version).toBe('001.003.000');
    expect(byId.get('daily-process')?.version).toBe('v1.7.1');
    expect(byId.get('playlist-studio')?.version).toBe('v1.8.0');
    expect(byId.get('outfit-stylist')?.version).toBe('v1.0.0');
    expect(byId.get('outfit-stylist')?.url).toBe('https://alphakate.github.io/outfit-stylist/');
    expect(byId.get('local-vlm-pipeline')?.version).toBe('v1.3.0');
    expect(byId.get('local-vlm-pipeline')?.url).toBe('https://alphakate.github.io/local-vlm-pipeline/');
  });

  it('rejects unsafe URL schemes like javascript: and data:', () => {
    expect(isSafeHttpUrl('https://alphakate.github.io/DocScannerWeb/')).toBe(true);
    expect(isSafeHttpUrl('http://localhost:3000')).toBe(true);
    expect(isSafeHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeHttpUrl('/relative/path')).toBe(false);

    const base = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
    const badUrlCatalog = {
      ...base,
      apps: [{ ...base.apps[0], url: 'javascript:alert(1)' }],
    };
    const res1 = validateCatalog(badUrlCatalog);
    expect(res1.ok).toBe(false);

    const badRepoCatalog = {
      ...base,
      apps: [{ ...base.apps[0], repoUrl: 'data:text/plain,evil' }],
    };
    const res2 = validateCatalog(badRepoCatalog);
    expect(res2.ok).toBe(false);
  });

  it('allows coming-soon apps with omitted or empty url, while requiring valid http/https when supplied', () => {
    const base = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));

    const comingSoonNoUrl = {
      ...base,
      apps: [
        ...base.apps,
        {
          id: 'marketing-studio',
          name: 'סטודיו שיווק',
          subtitle: 'אפליקציית שרת חיצוני בקרוב',
          hostId: 'external',
          version: '0.1.0',
          status: 'coming-soon',
          category: 'שיווק',
          icon: 'megaphone',
          accentColor: '#9334e6',
          updatedAt: '2026-11-30',
        },
        {
          id: 'future-crm',
          name: 'CRM עתידי',
          subtitle: 'בקרוב',
          url: '',
          hostId: 'external',
          version: '0.0.1',
          status: 'coming-soon',
          category: 'עסקים',
          icon: 'server',
          accentColor: '#188038',
          updatedAt: '2026-11-30',
        },
      ],
    };
    const validRes = validateCatalog(comingSoonNoUrl);
    expect(validRes.ok).toBe(true);
    if (validRes.ok) {
      expect(validRes.data.apps.find((a) => a.id === 'future-crm')?.url).toBeUndefined();
    }

    const comingSoonWithPreview = {
      ...base,
      apps: [
        ...base.apps,
        {
          id: 'staging-app',
          name: 'Staging App',
          subtitle: 'Preview',
          url: 'https://staging.example.com',
          hostId: 'external',
          version: '0.2.0',
          status: 'coming-soon',
          category: 'בדיקות',
          icon: 'globe',
          accentColor: '#1a73e8',
          updatedAt: '2026-11-30',
        },
      ],
    };
    expect(validateCatalog(comingSoonWithPreview).ok).toBe(true);

    const comingSoonBadUrl = {
      ...base,
      apps: [
        {
          ...base.apps[0],
          id: 'bad-coming-soon',
          status: 'coming-soon',
          url: 'javascript:void(0)',
        },
      ],
    };
    expect(validateCatalog(comingSoonBadUrl).ok).toBe(false);

    const activeMissingUrl = {
      ...base,
      apps: [
        {
          ...base.apps[0],
          status: 'active',
          url: '',
        },
      ],
    };
    expect(validateCatalog(activeMissingUrl).ok).toBe(false);
  });

  it('rejects duplicate app IDs and unknown hostId references', () => {
    const base = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));

    const dupIds = {
      ...base,
      apps: [base.apps[0], { ...base.apps[1], id: base.apps[0].id }],
    };
    expect(validateCatalog(dupIds).ok).toBe(false);

    const unknownHost = {
      ...base,
      apps: [{ ...base.apps[0], hostId: 'non-existent-server' }],
    };
    expect(validateCatalog(unknownHost).ok).toBe(false);
  });
});
