import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '../public');

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function blendPixel(buf, idx, r, g, b, alpha) {
  if (alpha <= 0) return;
  const a = Math.min(1, Math.max(0, alpha));
  const inv = 1 - a;
  buf[idx] = Math.round(buf[idx] * inv + r * a);
  buf[idx + 1] = Math.round(buf[idx + 1] * inv + g * a);
  buf[idx + 2] = Math.round(buf[idx + 2] * inv + b * a);
  buf[idx + 3] = 255;
}

function roundedRectSdf(x, y, cx, cy, halfW, halfH, radius) {
  const qx = Math.abs(x - cx) - halfW + radius;
  const qy = Math.abs(y - cy) - halfH + radius;
  const outDist = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
  const inDist = Math.min(Math.max(qx, qy), 0);
  return outDist + inDist - radius;
}

const DOTS = [
  { x: 19 / 64, y: 19 / 64, color: hexToRgb('#4285F4') },
  { x: 32 / 64, y: 19 / 64, color: hexToRgb('#EA4335') },
  { x: 45 / 64, y: 19 / 64, color: hexToRgb('#FBBC04') },
  { x: 19 / 64, y: 32 / 64, color: hexToRgb('#34A853') },
  { x: 32 / 64, y: 32 / 64, color: hexToRgb('#4285F4') },
  { x: 45 / 64, y: 32 / 64, color: hexToRgb('#EA4335') },
  { x: 19 / 64, y: 45 / 64, color: hexToRgb('#FBBC04') },
  { x: 32 / 64, y: 45 / 64, color: hexToRgb('#34A853') },
  { x: 45 / 64, y: 45 / 64, color: hexToRgb('#4285F4') },
];

function renderIconRgba(size) {
  const data = Buffer.alloc(size * size * 4);
  const bg = hexToRgb('#F8FAFD');
  const card = hexToRgb('#FFFFFF');
  const border = hexToRgb('#DFE3E8');

  const center = size / 2;
  const halfCard = (size * 56) / 64 / 2;
  const radius = (size * 15) / 64;
  const strokeWidth = Math.max(1.5, (size * 2) / 64);
  const dotRadius = (size * 4.5) / 64;

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const idx = (py * size + px) * 4;
      const x = px + 0.5;
      const y = py + 0.5;

      data[idx] = bg[0];
      data[idx + 1] = bg[1];
      data[idx + 2] = bg[2];
      data[idx + 3] = 255;

      const cardDist = roundedRectSdf(x, y, center, center, halfCard, halfCard, radius);
      const cardAlpha = Math.max(0, Math.min(1, 0.5 - cardDist));
      if (cardAlpha > 0) {
        blendPixel(data, idx, card[0], card[1], card[2], cardAlpha);
      }

      const borderDist = Math.abs(cardDist) - strokeWidth / 2;
      const borderAlpha = Math.max(0, Math.min(1, 0.5 - borderDist));
      if (borderAlpha > 0) {
        blendPixel(data, idx, border[0], border[1], border[2], borderAlpha);
      }

      for (const dot of DOTS) {
        const dx = x - dot.x * size;
        const dy = y - dot.y * size;
        const dist = Math.hypot(dx, dy) - dotRadius;
        const alpha = Math.max(0, Math.min(1, 0.5 - dist));
        if (alpha > 0) {
          blendPixel(data, idx, dot.color[0], dot.color[1], dot.color[2], alpha);
        }
      }
    }
  }

  return data;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePng(size, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const stride = size * 4 + 1;
  const raw = Buffer.alloc(stride * size);
  for (let y = 0; y < size; y++) {
    const rowStart = y * stride;
    raw[rowStart] = 0; // filter type None
    rgba.copy(raw, rowStart + 1, y * size * 4, (y + 1) * size * 4);
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

export function generateAllIcons(outputDir = PUBLIC_DIR) {
  fs.mkdirSync(outputDir, { recursive: true });
  const targets = [
    { filename: 'apple-touch-icon.png', size: 180 },
    { filename: 'icon-192.png', size: 192 },
    { filename: 'icon-512.png', size: 512 },
  ];

  for (const target of targets) {
    const rgba = renderIconRgba(target.size);
    const png = encodePng(target.size, rgba);
    fs.writeFileSync(path.join(outputDir, target.filename), png);
  }
  return targets;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const created = generateAllIcons();
  for (const item of created) {
    console.log(`Generated ${item.filename} (${item.size}x${item.size})`);
  }
}
