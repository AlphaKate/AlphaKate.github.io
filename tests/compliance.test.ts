import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  COMPLIANCE_UPDATED_AT,
  ISSUES_URL,
  OPEN_SOURCE_PACKAGES,
  REPO_URL,
  SECURITY_ADVISORY_URL,
} from '../src/constants/legal';
import { isSafeHttpUrl } from '../src/utils/catalogValidator';
import { STORAGE_KEY } from '../src/utils/storage';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');

describe('legal, accessibility, privacy, security compliance docs and metadata', () => {
  it('provides required compliance documents with expected standards markers', () => {
    const license = fs.readFileSync(path.join(ROOT_DIR, 'LICENSE'), 'utf8');
    const privacy = fs.readFileSync(path.join(ROOT_DIR, 'PRIVACY.md'), 'utf8');
    const security = fs.readFileSync(path.join(ROOT_DIR, 'SECURITY.md'), 'utf8');
    const accessibility = fs.readFileSync(path.join(ROOT_DIR, 'ACCESSIBILITY.md'), 'utf8');

    expect(license).toContain('MIT License');
    expect(license).toContain('AS IS');

    expect(privacy).toContain(STORAGE_KEY);
    expect(security).toContain('security/advisories/new');
    expect(accessibility).toContain('5568');
    expect(accessibility).toContain('WCAG 2.1');
  });

  it('validates legal URLs and keeps OPEN_SOURCE_PACKAGES synced with package.json', () => {
    expect(isSafeHttpUrl(REPO_URL)).toBe(true);
    expect(isSafeHttpUrl(ISSUES_URL)).toBe(true);
    expect(isSafeHttpUrl(SECURITY_ADVISORY_URL)).toBe(true);
    expect(/^\d{4}-\d{2}-\d{2}$/.test(COMPLIANCE_UPDATED_AT)).toBe(true);

    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8'));
    const allDeps: Record<string, string> = {
      ...(pkg.dependencies ?? {}),
      ...(pkg.devDependencies ?? {}),
    };

    expect(OPEN_SOURCE_PACKAGES.length).toBeGreaterThanOrEqual(8);
    for (const item of OPEN_SOURCE_PACKAGES) {
      expect(isSafeHttpUrl(item.url)).toBe(true);
      expect(allDeps[item.packageName]).toBe(item.version);
      expect(item.license.trim().length).toBeGreaterThan(0);
    }
  });

  it('enforces strict CSP and RTL metadata in index.html', () => {
    const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
    expect(html).toContain('lang="he"');
    expect(html).toContain('dir="rtl"');
    expect(html).toContain("form-action 'none'");
    expect(html).toContain("object-src 'none'");
    expect(html).toContain('X-Content-Type-Options');
  });
});
