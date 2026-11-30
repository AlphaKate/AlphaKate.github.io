import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

export function bumpSemVer(current, kind) {
  if (typeof current !== 'string' || !/^\d+\.\d+\.\d+$/.test(current)) {
    throw new Error(`Invalid SemVer string: "${current}"`);
  }
  const [major, minor, patch] = current.split('.').map(Number);

  switch (kind) {
    case 'patch':
      return `${major}.${minor}.${patch + 1}`;
    case 'minor':
      return `${major}.${minor + 1}.0`;
    case 'major':
      return `${major + 1}.0.0`;
    default:
      throw new Error(`Invalid bump kind "${kind}". Use: patch | minor | major`);
  }
}

function formatToday() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function runCli() {
  const kind = process.argv[2];
  if (!kind || !['patch', 'minor', 'major'].includes(kind)) {
    console.error('Usage: npm run version:bump -- <patch|minor|major>');
    process.exit(1);
  }

  const pkgPath = path.join(ROOT_DIR, 'package.json');
  const versionTsPath = path.join(ROOT_DIR, 'src/constants/version.ts');
  const changelogPath = path.join(ROOT_DIR, 'CHANGELOG.md');

  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  const nextVersion = bumpSemVer(pkg.version, kind);
  const today = formatToday();

  pkg.version = nextVersion;
  fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');

  let versionTs = fs.readFileSync(versionTsPath, 'utf8');
  versionTs = versionTs.replace(
    /export const HUB_VERSION = '[^']+';/,
    `export const HUB_VERSION = '${nextVersion}';`
  );
  versionTs = versionTs.replace(
    /export const HUB_RELEASE_DATE = '[^']+';/,
    `export const HUB_RELEASE_DATE = '${today}';`
  );

  const releaseStub = [
    '  {',
    `    version: '${nextVersion}',`,
    `    date: '${today}',`,
    '    highlights: [',
    `      'עדכון גרסה ${nextVersion}.',`,
    '    ],',
    '  },',
  ].join('\n');

  versionTs = versionTs.replace(
    'export const HUB_RELEASES: ReleaseNote[] = [\n',
    `export const HUB_RELEASES: ReleaseNote[] = [\n${releaseStub}\n`
  );
  fs.writeFileSync(versionTsPath, versionTs, 'utf8');

  const changelog = fs.readFileSync(changelogPath, 'utf8');
  const newSection = `## [${nextVersion}] - ${today}\n### מה חדש בגרסה זו\n- עדכון גרסה ${nextVersion}.\n\n`;
  const markerIndex = changelog.indexOf('## [');
  const updatedChangelog =
    markerIndex >= 0
      ? changelog.slice(0, markerIndex) + newSection + changelog.slice(markerIndex)
      : `${changelog.trimEnd()}\n\n${newSection}`;
  fs.writeFileSync(changelogPath, updatedChangelog, 'utf8');

  console.log(`Bumped Apps Hub version: v${nextVersion} (${today})`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  runCli();
}
