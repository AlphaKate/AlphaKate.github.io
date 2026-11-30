import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  HUB_RELEASES,
  HUB_RELEASE_DATE,
  HUB_VERSION,
  SEMVER_REGEX,
  formatHubVersion,
  isValidSemVer,
} from '../src/constants/version';
import { bumpSemVer } from '../scripts/bump-version.mjs';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');

describe('Hub version management and synchronization', () => {
  it('uses a valid SemVer HUB_VERSION and formats with v prefix', () => {
    expect(SEMVER_REGEX.test(HUB_VERSION)).toBe(true);
    expect(isValidSemVer(HUB_VERSION)).toBe(true);
    expect(isValidSemVer('v1.0.0')).toBe(false);
    expect(isValidSemVer('1.0')).toBe(false);
    expect(isValidSemVer('')).toBe(false);

    expect(formatHubVersion()).toBe(`v${HUB_VERSION}`);
    expect(formatHubVersion('2.4.1')).toBe('v2.4.1');
  });

  it('matches package.json, CHANGELOG.md, and HUB_RELEASES', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8'));
    const changelog = fs.readFileSync(path.join(ROOT_DIR, 'CHANGELOG.md'), 'utf8');

    expect(HUB_VERSION).toBe(pkg.version);
    expect(changelog).toContain(`## [${HUB_VERSION}]`);
    expect(HUB_RELEASES.length).toBeGreaterThan(0);
    expect(HUB_RELEASES[0].version).toBe(HUB_VERSION);
    expect(HUB_RELEASES[0].date).toBe(HUB_RELEASE_DATE);
    expect(HUB_RELEASES[0].highlights.length).toBeGreaterThan(0);
  });

  it('bumpSemVer increments patch, minor, and major accurately and rejects invalid input', () => {
    expect(bumpSemVer('1.0.0', 'patch')).toBe('1.0.1');
    expect(bumpSemVer('1.2.9', 'minor')).toBe('1.3.0');
    expect(bumpSemVer('1.2.9', 'major')).toBe('2.0.0');

    expect(() => bumpSemVer('invalid', 'patch')).toThrow();
    expect(() => bumpSemVer('1.0.0', 'prerelease' as unknown as 'patch')).toThrow();
  });
});
