// Makes the site's photos: crops, gently sharpens and saves each one as WebP in
// several widths (phones load the small one), plus a tiny blurred preview that shows
// while the real photo loads. Originals live in assets/ (git-ignored).
//
//   npm run images
//
// Writes public/img/<name>-<width>.webp and src/images.json (sizes + previews).

import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

const OWNER = 'assets/maps-owner/';
const IG = 'assets/instagram/';

// name, source, crop (fractions of the photo: top and bottom), widths
const CARD = [480, 960, 1400];
const WIDE = [800, 1400, 2000];
const list = [
  ['hero', OWNER + 'm39.jpg', null, [480, 800, 1200, 1600]],
  ['hero-wide', OWNER + 'm39.jpg', [0.27, 0.59], [960, 1440, 2200]],
  ['inside', OWNER + 'm01.jpg', null, CARD],
  ['mural', OWNER + 'm07.jpg', null, CARD],
  ['sip', OWNER + 'm18.jpg', null, CARD],
  ['bakes', OWNER + 'm25.jpg', null, CARD],
  ['lamps', OWNER + 'm20.jpg', null, CARD],
  ['dog', OWNER + 'm44.jpg', null, CARD],
  ['dog-2', OWNER + 'm48.jpg', null, CARD],
  ['view', OWNER + 'm43.jpg', [0.12, 1], CARD],
  ['corner', OWNER + 'm17.jpg', null, CARD],
  ['deck', OWNER + 'm22.jpg', null, CARD],
  ['lights', OWNER + 'm12.jpg', null, CARD],
  ['welcome', OWNER + 'm26.jpg', null, CARD],
  ['flowers', OWNER + 'm19.jpg', null, CARD],
  ['night', OWNER + 'm38.jpg', [0.45, 0.97], WIDE],
  ['evening', OWNER + 'm04.jpg', null, CARD],
  ['cake', OWNER + 'm27.jpg', null, CARD],
  ['rc', OWNER + 'm30.jpg', null, CARD],
  ['rc-2', OWNER + 'm03.jpg', null, CARD],
  ['salad', OWNER + 'm13.jpg', null, CARD],
  ['sourdough', OWNER + 'm02.jpg', null, CARD],
  ['skillet', OWNER + 'm10.jpg', null, CARD],
  ['pasta', OWNER + 'm36.jpg', null, CARD],
  ['tart', OWNER + 'm09.jpg', null, CARD],
  ['cheesecake', OWNER + 'm23.jpg', null, CARD],
  ['burgers', IG + 'p-DgaCo8sCJhS.jpg', [0.5, 1], [480, 960]],
  ['cutlets', IG + 'p-DghZiu8SVO0.jpg', [0.45, 0.865], [480, 960]],
  ['reel-open', IG + 'reel-Dcd8KYjB12A.jpg', null, [400, 640]],
  ['reel-burger', IG + 'reel-DgiCknFIOPt.jpg', null, [400, 800]],
  ['reel-cooler', IG + 'reel-DgcrBdLKUZC.jpg', null, [400, 640]],
  ['reel-xmas', IG + 'reel-DgNgfWcKpjo.jpg', [0.55, 1], [400, 800]],
];

const out = 'public/img/';
await mkdir(out, { recursive: true });
const manifest = {};

for (const [name, src, crop, widths] of list) {
  let img = sharp(src).rotate(); // follow the phone's orientation flag
  const { width: w0, height: h0 } = await sharp(await img.clone().toBuffer()).metadata();
  if (crop) {
    const top = Math.round(h0 * crop[0]);
    img = img.extract({ left: 0, top, width: w0, height: Math.round(h0 * crop[1]) - top });
  }
  const base = await img.toBuffer();
  const { width, height } = await sharp(base).metadata();

  for (const w of widths) {
    if (w > width) continue;
    await sharp(base)
      .resize(w)
      .modulate({ saturation: 1.05 })
      .sharpen({ sigma: 0.6 })
      .webp({ quality: 74, effort: 5 })
      .toFile(`${out}${name}-${w}.webp`);
  }
  const made = widths.filter((w) => w <= width);
  if (made.length === 0) made.push(width);
  const tiny = await sharp(base).resize(16).webp({ quality: 40 }).toBuffer();
  manifest[name] = {
    w: width,
    h: height,
    widths: made,
    lqip: `data:image/webp;base64,${tiny.toString('base64')}`,
  };
  console.log(name, `${width}x${height}`, made.join(','));
}

await writeFile('src/images.json', JSON.stringify(manifest, null, 1) + '\n');
