import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function readPngHeader(filePath: string) {
  const buf = fs.readFileSync(filePath);
  return {
    signature: buf.subarray(0, 8),
    chunkType: buf.subarray(12, 16).toString('ascii'),
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    byteLength: buf.length,
  };
}

describe('PWA manifest and icons', () => {
  it('manifest.json uses relative paths and Hebrew RTL settings', () => {
    const manifestPath = path.join(PUBLIC_DIR, 'manifest.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

    expect(manifest.dir).toBe('rtl');
    expect(manifest.lang).toBe('he');
    expect(manifest.start_url).toBe('./');
    expect(manifest.scope).toBe('./');
    expect(Array.isArray(manifest.icons)).toBe(true);
    expect(manifest.icons.length).toBeGreaterThanOrEqual(3);

    for (const icon of manifest.icons) {
      expect(typeof icon.src).toBe('string');
      expect(icon.src.startsWith('./')).toBe(true);
      const iconFile = path.join(PUBLIC_DIR, icon.src.slice(2));
      expect(fs.existsSync(iconFile)).toBe(true);
    }
  });

  it('PNG icons have valid PNG signatures and expected non-zero dimensions', () => {
    const expectedSizes: Record<string, number> = {
      'apple-touch-icon.png': 180,
      'icon-192.png': 192,
      'icon-512.png': 512,
    };

    for (const [filename, expectedSize] of Object.entries(expectedSizes)) {
      const filePath = path.join(PUBLIC_DIR, filename);
      expect(fs.existsSync(filePath)).toBe(true);
      const header = readPngHeader(filePath);
      expect(header.signature.equals(PNG_SIGNATURE)).toBe(true);
      expect(header.chunkType).toBe('IHDR');
      expect(header.width).toBe(expectedSize);
      expect(header.height).toBe(expectedSize);
      expect(header.byteLength).toBeGreaterThan(200);
    }
  });
});
