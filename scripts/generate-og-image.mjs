/**
 * Generates branded PNG images for SEO / social sharing with zero dependencies:
 *   - public/og-image.png         1200x630 (Open Graph / Twitter card)
 *   - public/icon-192.png          192x192 (manifest icon)
 *   - public/icon-512.png          512x512 (manifest icon)
 *   - public/apple-touch-icon.png  180x180 (iOS home screen)
 *
 * Run with:  node scripts/generate-og-image.mjs
 */
import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = join(__dirname, "..", "public");

// ---------------------------------------------------------------------------
// Brand palette (matches the site)
// ---------------------------------------------------------------------------
const DEEP_RED = [178, 34, 34];
const CREAM = [245, 233, 201];
const MUSTARD = [212, 160, 23];
const INK = [26, 26, 26];

// ---------------------------------------------------------------------------
// Tiny RGBA canvas
// ---------------------------------------------------------------------------
function canvas(w, h) {
  return { w, h, data: new Uint8Array(w * h * 4) };
}

function px(c, x, y, [r, g, b], a = 255) {
  x = Math.round(x);
  y = Math.round(y);
  if (x < 0 || y < 0 || x >= c.w || y >= c.h) return;
  const i = (y * c.w + x) * 4;
  c.data[i] = r;
  c.data[i + 1] = g;
  c.data[i + 2] = b;
  c.data[i + 3] = a;
}

function fillCircle(c, cx, cy, r, color) {
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) {
    for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
      const dx = x - cx;
      const dy = y - cy;
      if (dx * dx + dy * dy <= r * r) px(c, x, y, color);
    }
  }
}

function strokeCircle(c, cx, cy, r, width, color) {
  const outer = (r + width / 2) ** 2;
  const inner = Math.max(0, r - width / 2) ** 2;
  for (let y = Math.floor(cy - r - width / 2); y <= Math.ceil(cy + r + width / 2); y++) {
    for (let x = Math.floor(cx - r - width / 2); x <= Math.ceil(cx + r + width / 2); x++) {
      const d = (x - cx) ** 2 + (y - cy) ** 2;
      if (d <= outer && d >= inner) px(c, x, y, color);
    }
  }
}

function drawLine(c, x1, y1, x2, y2, width, color) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const steps = Math.max(1, Math.ceil(len));
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    fillCircle(c, x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, width / 2, color);
  }
}

function fillRect(c, x, y, w, h, color) {
  for (let yy = Math.floor(y); yy < y + h; yy++) {
    for (let xx = Math.floor(x); xx < x + w; xx++) px(c, xx, yy, color);
  }
}

// ---------------------------------------------------------------------------
// 5x7 pixel font (uppercase A-Z, 0-9, space, -, ., star)
// ---------------------------------------------------------------------------
const FONT = {
  A: [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  B: ["####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."],
  C: [".####", "#....", "#....", "#....", "#....", "#....", ".####"],
  D: ["####.", "#...#", "#...#", "#...#", "#...#", "#...#", "####."],
  E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  F: ["#####", "#....", "#....", "####.", "#....", "#....", "#...."],
  G: [".####", "#....", "#....", "#.###", "#...#", "#...#", ".###."],
  H: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  I: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "#####"],
  J: ["..###", "...#.", "...#.", "...#.", "...#.", "#..#.", ".##.."],
  K: ["#...#", "#..#.", "#.#..", "##...", "#.#..", "#..#.", "#...#"],
  L: ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
  M: ["#...#", "##.##", "#.#.#", "#.#.#", "#...#", "#...#", "#...#"],
  N: ["#...#", "##..#", "#.#.#", "#..##", "#...#", "#...#", "#...#"],
  O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  P: ["####.", "#...#", "#...#", "####.", "#....", "#....", "#...."],
  Q: [".###.", "#...#", "#...#", "#...#", "#.#.#", "#..#.", ".##.#"],
  R: ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"],
  S: [".####", "#....", "#....", ".###.", "....#", "....#", "####."],
  T: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
  U: ["#...#", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  V: ["#...#", "#...#", "#...#", "#...#", "#...#", ".#.#.", "..#.."],
  W: ["#...#", "#...#", "#...#", "#.#.#", "#.#.#", "##.##", "#...#"],
  X: ["#...#", "#...#", ".#.#.", "..#..", ".#.#.", "#...#", "#...#"],
  Y: ["#...#", "#...#", ".#.#.", "..#..", "..#..", "..#..", "..#.."],
  Z: ["#####", "....#", "...#.", "..#..", ".#...", "#....", "#####"],
  "0": [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
  "1": ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", "#####"],
  "2": [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
  "3": ["#####", "....#", "....#", ".###.", "....#", "....#", "#####"],
  "4": ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
  "5": ["#####", "#....", "#....", "####.", "....#", "....#", "####."],
  "6": [".###.", "#....", "#....", "####.", "#...#", "#...#", ".###."],
  "7": ["#####", "....#", "...#.", "..#..", ".#...", ".#...", ".#..."],
  "8": [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
  "9": [".###.", "#...#", "#...#", ".####", "....#", "....#", ".###."],
  "-": [".....", ".....", ".....", "#####", ".....", ".....", "....."],
  ".": [".....", ".....", ".....", ".....", ".....", ".##..", ".##.."],
  " ": [".....", ".....", ".....", ".....", ".....", ".....", "....."],
  "★": ["..#..", ".#.#.", "#####", ".#.#.", "..#..", "..#..", "..#.."],
};

function textWidth(text, scale) {
  return (text.length * 7 - 2) * scale; // each glyph 5 wide + 2 gap
}

function drawText(c, text, centerX, y, scale, color) {
  let x = centerX - textWidth(text, scale) / 2;
  for (const ch of text) {
    const g = FONT[ch] ?? FONT[" "];
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 5; col++) {
        if (g[row][col] === "#") {
          for (let dy = 0; dy < scale; dy++) {
            for (let dx = 0; dx < scale; dx++) {
              px(c, x + col * scale + dx, y + row * scale + dy, color);
            }
          }
        }
      }
    }
    x += 7 * scale;
  }
}

// ---------------------------------------------------------------------------
// Vintage wheel badge (inspired by the site favicon)
// ---------------------------------------------------------------------------
function drawBadge(c, cx, cy, r) {
  fillCircle(c, cx, cy, r, CREAM);                    // outer cream disc
  strokeCircle(c, cx, cy, r * 0.88, r * 0.19, DEEP_RED); // red ring
  strokeCircle(c, cx, cy, r * 0.76, r * 0.05, CREAM); // thin cream ring
  // 12 spokes, cream, spanning the red ring band
  for (let i = 0; i < 12; i++) {
    const ang = (i * Math.PI * 2) / 12;
    const x1 = cx + Math.cos(ang) * r * 0.3;
    const y1 = cy + Math.sin(ang) * r * 0.3;
    const x2 = cx + Math.cos(ang) * r * 0.99;
    const y2 = cy + Math.sin(ang) * r * 0.99;
    drawLine(c, x1, y1, x2, y2, r * 0.06, CREAM);
  }
  fillCircle(c, cx, cy, r * 0.3, DEEP_RED);  // hub
  fillCircle(c, cx, cy, r * 0.15, CREAM);    // hub dot
  fillCircle(c, cx, cy, r * 0.06, DEEP_RED); // center dot
}

// ---------------------------------------------------------------------------
// Compositions
// ---------------------------------------------------------------------------
function ogImage() {
  const W = 1200;
  const H = 630;
  const c = canvas(W, H);

  fillRect(c, 0, 0, W, H, DEEP_RED); // background

  // cream frame
  const F = 26;
  drawLine(c, F, F, W - F, F, 10, CREAM);
  drawLine(c, F, H - F, W - F, H - F, 10, CREAM);
  drawLine(c, F, F, F, H - F, 10, CREAM);
  drawLine(c, W - F, F, W - F, H - F, 10, CREAM);

  drawText(c, "MANISH CYCLE STORE", W / 2, 92, 9, CREAM);
  drawBadge(c, W / 2, 350, 185);
  drawText(c, "★ EST. 1985 ★ TULSIPUR ★ GONDA ★", W / 2, 560, 5, MUSTARD);

  return encodePNG(c);
}

function appIcon(size) {
  const c = canvas(size, size);
  fillRect(c, 0, 0, size, size, DEEP_RED);
  drawBadge(c, size / 2, size / 2, size * 0.42);
  return encodePNG(c);
}

// ---------------------------------------------------------------------------
// Minimal PNG encoder (RGBA, no deps)
// ---------------------------------------------------------------------------
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const typeBuf = Buffer.from(type, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])));
  return Buffer.concat([len, typeBuf, data, crc]);
}

function encodePNG(c) {
  const { w, h, data } = c;
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  const stride = w * 4 + 1;
  const raw = Buffer.alloc(stride * h);
  for (let y = 0; y < h; y++) {
    raw[y * stride] = 0; // filter: none
    Buffer.from(data.buffer, y * w * 4, w * 4).copy(raw, y * stride + 1);
  }
  const idat = deflateSync(raw, { level: 9 });
  return Buffer.concat([sig, chunk("IHDR", ihdr), chunk("IDAT", idat), chunk("IEND", Buffer.alloc(0))]);
}

// ---------------------------------------------------------------------------
// Write files
// ---------------------------------------------------------------------------
mkdirSync(PUBLIC_DIR, { recursive: true });
const files = [
  ["og-image.png", ogImage()],
  ["icon-192.png", appIcon(192)],
  ["icon-512.png", appIcon(512)],
  ["apple-touch-icon.png", appIcon(180)],
];
for (const [name, buf] of files) {
  writeFileSync(join(PUBLIC_DIR, name), buf);
  console.log(`wrote public/${name} (${buf.length} bytes)`);
}
