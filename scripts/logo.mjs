// Lifts the Kaahtru logo off the menu poster (assets/maps-owner/m05.jpg) until the
// owners send the real logo file. Makes:
//   public/img/logo-mark.png  teal waves + gold bowl, transparent background
//   public/img/logo-word.png  "KAAHTRU · THE CAFE ·" as a white shape (the site tints it)
//   public/favicon.png, public/apple-touch-icon.png
//
//   node scripts/logo.mjs

import sharp from 'sharp';

const SRC = 'assets/maps-owner/m05.jpg';
const BG = [28, 20, 16]; // the poster's dark background

async function cut({ left, top, width, height }, lo, hi, white) {
  const { data, info } = await sharp(SRC).extract({ left, top, width, height }).raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += info.channels, j += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const v = Math.max(r, g, b);
    const a = Math.min(1, Math.max(0, (v - lo) / (hi - lo)));
    const un = (c, k) => (a > 0.02 ? Math.min(255, Math.max(0, (c - BG[k] * (1 - a)) / a)) : 0);
    out[j] = white ? 255 : un(r, 0);
    out[j + 1] = white ? 255 : un(g, 1);
    out[j + 2] = white ? 255 : un(b, 2);
    out[j + 3] = Math.round(a * 255);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png();
}

const mark = await cut({ left: 360, top: 24, width: 280, height: 112 }, 58, 118, false);
await mark.clone().toFile('public/img/logo-mark.png');

const word = await (await cut({ left: 252, top: 150, width: 508, height: 55 }, 70, 170, true)).toBuffer();
const cafe = await (await cut({ left: 372, top: 218, width: 286, height: 31 }, 70, 150, true)).toBuffer();
await sharp({ create: { width: 508, height: 99, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([
    { input: word, left: 0, top: 0 },
    { input: cafe, left: 120, top: 68 },
  ])
  .png()
  .toFile('public/img/logo-word.png');

const markBuf = await mark.toBuffer();
for (const [file, size, pad] of [
  ['public/favicon.png', 64, 4],
  ['public/apple-touch-icon.png', 180, 22],
]) {
  const m = await sharp(markBuf).resize(size - pad * 2).toBuffer();
  const meta = await sharp(m).metadata();
  await sharp({ create: { width: size, height: size, channels: 4, background: '#1e2a22' } })
    .composite([{ input: m, left: pad, top: Math.round((size - meta.height) / 2) }])
    .png()
    .toFile(file);
}
console.log('logo done');
