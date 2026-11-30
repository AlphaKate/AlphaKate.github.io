import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const WORKSPACE_DIR = path.resolve(ROOT_DIR, '..');
const CATALOG_PATH = path.join(ROOT_DIR, 'public/apps.json');

function readDocScannerVersion(dir) {
  const filePath = path.join(dir, 'CHANGELOG.md');
  if (!fs.existsSync(filePath)) return null;
  const content = fs.readFileSync(filePath, 'utf8');
  const match = content.match(/\[גרסה\s+([^\]]+)\]/u) || content.match(/(\d+\.\d+\.\d+)/);
  return match ? match[1].trim() : null;
}

function readMomPartyVersion(dir) {
  const filePath = path.join(dir, 'src/constants/version.ts');
  if (!fs.existsSync(filePath)) return null;
  const content = fs.readFileSync(filePath, 'utf8');
  const match = content.match(/APP_VERSION\s*=\s*['"]([^'"]+)['"]/);
  return match ? match[1].trim() : null;
}

function readDailyProcessVersion(dir) {
  if (!fs.existsSync(path.join(dir, '.git'))) return null;
  try {
    const tag = execFileSync('git', ['-C', dir, 'describe', '--tags', '--abbrev=0'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return tag || null;
  } catch {
    return null;
  }
}

function readPlaylistStudioVersion(dir) {
  const filePath = path.join(dir, 'public/app.js');
  if (!fs.existsSync(filePath)) return null;
  const content = fs.readFileSync(filePath, 'utf8');
  const match = content.match(/APP_VERSION\s*=\s*['"]([^'"]+)['"]/);
  return match ? match[1].trim() : null;
}

const DETECTORS = {
  'doc-scanner': { folder: 'DocScannerWeb', detect: readDocScannerVersion },
  'mom-70-party': { folder: 'Mom70PartyApp', detect: readMomPartyVersion },
  'daily-process': { folder: 'MyDailyGoalListProc', detect: readDailyProcessVersion },
  'playlist-studio': { folder: 'PlaylistBuilderApp', detect: readPlaylistStudioVersion },
};

function main() {
  const strict = process.argv.includes('--strict');
  if (!fs.existsSync(CATALOG_PATH)) {
    console.error(`Missing catalog file: ${CATALOG_PATH}`);
    process.exit(1);
  }

  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
  let hasDrift = false;

  console.log('Checking local sibling app versions against public/apps.json:\n');
  for (const app of catalog.apps ?? []) {
    const detector = DETECTORS[app.id];
    if (!detector) {
      console.log(`- ${app.id}: catalog=${app.version} | local=(not mapped)`);
      continue;
    }

    const appDir = path.join(WORKSPACE_DIR, detector.folder);
    const localVersion = fs.existsSync(appDir) ? detector.detect(appDir) : null;

    if (!localVersion) {
      console.log(`- ${app.id}: catalog=${app.version} | local=(unavailable in ${detector.folder})`);
      continue;
    }

    const match = localVersion === app.version;
    if (!match) hasDrift = true;
    const label = match ? 'MATCH' : 'DRIFT';
    console.log(`- ${app.id}: catalog=${app.version} | local=${localVersion} [${label}]`);
  }

  if (strict && hasDrift) {
    console.error('\nVersion drift detected in --strict mode.');
    process.exit(1);
  }
}

main();
