// Builds web copies of the original assets into public/images (WebP, never upscaled).
// Originals stay untouched in docs/source-audit/original-assets (gitignored).
// One-off tool: run `npm i --no-save sharp` first (sharp is not a project dependency).
import sharp from 'sharp';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SRC = ['docs/source-audit/original-assets/pages', 'docs/source-audit/original-assets/media-library'];
const OUT = 'public/images';
mkdirSync(OUT, { recursive: true });

const find = (f) => {
  for (const d of SRC) if (existsSync(join(d, f))) return join(d, f);
  throw new Error('missing ' + f);
};

// [source file, output slug, max width, also make a 960w copy?]
const LIST = [
  // hero
  ['hero-image-of-courtyard.jpg', 'hero-courtyard-day', 1920, true],
  ['view-of-beach-from-pool.jpg', 'hero-pool-to-sea', 1600, true],
  ['courtyard-wide-image.jpg', 'hero-courtyard-night', 1920, true],
  // about
  ['about-us-header-image.jpg', 'about-courtyard', 1440],
  ['hanging-on-the-beach.jpg', 'about-beanbags', 850],
  // stay
  ['Accomodation-bed-made-header-iamge.jpg', 'stay-studio', 1440],
  ['2ef48c44-558e-4944-98be-89df795c2431-1.jpeg', 'stay-lodge', 720],
  ['d93dcc11-0c5f-4534-8381-f605d82f3820.webp', 'stay-villa', 720],
  ['204792229-1.jpg', 'room-1', 640], ['204792314-1.jpg', 'room-2', 640], ['204792343-1.jpg', 'room-3', 640],
  ['351024537-1.jpg', 'room-4', 512], ['351024546-1.jpg', 'room-5', 911], ['515823112-1.jpg', 'room-6', 638],
  ['5232206c-6a8b-49fb-904f-7586ed38edd3.jpeg', 'room-7', 720], ['6232ce93-88df-456b-9300-73068dd115c5.jpeg', 'room-8', 720],
  ['64b42615-f55e-4620-8e27-d35cae2b3836-1.webp', 'room-9', 720], ['befbc1d5-41c5-4538-b73d-c11ad39cabe6.jpeg', 'room-10', 720],
  ['dd5b3a88-9005-47ec-9628-a1380cf55a12.webp', 'room-11', 720], ['afece8f5-ce04-4537-83f4-2c6dbcc86620-1.webp', 'room-12', 1200],
  ['1f15a672-b2d3-46cb-a8c9-4575c82d4ff6-1.jpeg', 'room-13', 720], ['3-monkeys-gallery-image-26.jpg', 'room-14', 800],
  ['3-monkeys-gallery-image-25.jpg', 'room-15', 800],
  // beach club
  ['rsw_1160h_1547.webp', 'bc-bar-night', 1160],
  ['3-mokeys-gallery1.jpg', 'bc-breakfast', 600],
  ['watermelon-cocktail.jpg', 'bc-watermelon', 800],
  ['3-monkeys-gallery-image-21.jpg', 'ev-pool-party', 800],
  ['rsw_984h_729.webp', 'ev-live-music', 984],
  ['3-monkeys-gallery-image-16.jpg', 'ev-pizza', 800],
  ['rsw_984h_1207.webp', 'ev-cocktail', 984],
  ['rsw_1160h_773-2.webp', 'ev-sunset', 1160],
  ['3-mokeys-gallery2.jpg', 'food-1', 600], ['3-mokeys-gallery3.jpg', 'food-2', 600], ['3-mokeys-gallery4.jpg', 'food-3', 600],
  ['3-mokeys-gallery5.jpg', 'food-4', 600], ['apple-cocktail.jpg', 'drink-1', 850], ['orange-cocktail.jpg', 'drink-2', 850],
  ['sandwich-with-beach-background.jpg', 'food-5', 1440], ['beach-bar-lit-up-at-night.jpg', 'bar-1', 850],
  ['beach-club-cafe.jpg', 'bar-2', 850], ['coconuts-on-bar.jpg', 'bar-3', 850],
  ['3-monkeys-gallery-image-13.jpg', 'club-1', 800], ['3-monkeys-gallery-image-15.jpg', 'club-2', 800],
  ['3-monkeys-gallery-image-17.jpg', 'club-3', 800], ['3-monkeys-gallery-image-19.jpg', 'club-4', 800],
  ['3-monkeys-gallery-image-20.jpg', 'club-5', 800], ['3-monkeys-gallery-image-22.jpg', 'club-6', 800],
  ['3-monkeys-gallery-image-23.jpg', 'club-7', 800], ['3-monkeys-gallery-image-24.jpg', 'club-8', 800],
  ['577438233.jpg', 'club-9', 1024], ['577437571.jpg', 'club-10', 1024], ['rsw_1160h_773.webp', 'club-11', 1160],
  ['rsw_1160h_773-1.webp', 'club-12', 1160], ['rsw_1160h_773-3.webp', 'club-13', 1160], ['rsw_984h_1169.webp', 'club-14', 984],
  ['rsw_984h_1191.webp', 'club-15', 984], ['3-monkeys-gallery-image-9.jpg', 'club-16', 800],
  // island fit
  ['gymtest.jpg', 'fit-gym', 1800, true],
  ['pilates-class-at-rooftop-gym.jpg', 'fit-pilates', 1000],
  ['wellness-header-image.jpg', 'fit-hiit', 1440],
  ['guests-in-sauna-header-image2.jpg', 'fit-sauna', 1440],
  ['guests-in-hot-tub-header-iamge.jpg', 'fit-hottub', 1440],
  ['crossfit-ropes.jpg', 'fit-crossfit', 1000],
  ['3-monkeys-gallery-image-1.jpg', 'gym-1', 800], ['3-monkeys-gallery-image-2.jpg', 'gym-2', 800],
  ['3-monkeys-gallery-image-3.jpg', 'gym-3', 800], ['3-monkeys-gallery-image-4.jpg', 'gym-4', 800],
  ['3-monkeys-gallery-image-5.jpg', 'gym-5', 800], ['3-monkeys-gallery-image-6.jpg', 'gym-6', 800],
  ['3-monkeys-gallery-image-7.jpg', 'gym-7', 800], ['3-monkeys-gallery-image-8.jpg', 'gym-8', 800],
  ['3-monkeys-gallery-image-10.jpg', 'gym-9', 800], ['3-monkeys-gallery-image-11.jpg', 'gym-10', 800],
  ['3-monkeys-gallery-image-12.jpg', 'gym-11', 800], ['3-monkeys-gallery-image-14.jpg', 'gym-12', 800],
  ['3-mokeys-wellness-gallery1.jpg', 'gym-13', 780], ['3-mokeys-wellness-gallery2.jpg', 'gym-14', 804],
  // surf
  ['186335986.jpg', 'surf-boat', 720],
];

const sizes = {};
for (const [file, slug, max, half] of LIST) {
  const src = find(file);
  const img = sharp(src).rotate();
  const meta = await img.metadata();
  const w = Math.min(max, meta.width);
  const out = await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(join(OUT, slug + '.webp'));
  sizes[slug] = [out.width, out.height];
  if (half && w > 1100) {
    await sharp(src).rotate().resize({ width: 960 }).webp({ quality: 78 }).toFile(join(OUT, slug + '-960.webp'));
  }
}

// Posters for the videos (frames exported with ffmpeg into the scratch folder are passed in as args)
const [aboutPoster, surfPoster, filmPoster] = process.argv.slice(2);
if (aboutPoster) await sharp(aboutPoster).webp({ quality: 78 }).toFile('public/media/about-poster.webp');
if (surfPoster) await sharp(surfPoster).webp({ quality: 78 }).toFile('public/media/surf-poster.webp');
if (filmPoster) await sharp(filmPoster).resize({ width: 1280 }).webp({ quality: 78 }).toFile('public/media/film-poster.webp');

// Logo: remove the white background; the black artwork itself is unchanged.
{
  const src = find('3monkeyslogo-simple-web.jpg');
  const { data, info } = await sharp(src).greyscale().raw().toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const a = 255 - data[i];
    rgba[i * 4] = 0; rgba[i * 4 + 1] = 0; rgba[i * 4 + 2] = 0;
    rgba[i * 4 + 3] = a < 18 ? 0 : Math.min(255, Math.round(a * 1.08));
  }
  await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toFile(join(OUT, 'logo-3monkeys.png'));
  sizes['logo-3monkeys'] = [info.width, info.height];
}
// Footer mark (aqua monkeys) and favicon
{
  const out = await sharp(find('3monkeyslogo-no-text.png')).trim().png().toFile(join(OUT, 'logo-monkeys-aqua.png'));
  sizes['logo-monkeys-aqua'] = [out.width, out.height];
  await sharp(find('weblogoheads.jpg')).resize(512, 512).png().toFile('app/icon.png');
  await sharp(find('weblogoheads.jpg')).resize(180, 180).png().toFile('app/apple-icon.png');
}

writeFileSync('data/image-sizes.json', JSON.stringify(sizes, null, 1));
console.log('built', Object.keys(sizes).length, 'images');
