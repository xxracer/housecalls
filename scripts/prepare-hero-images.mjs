import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const WIDTH = 1600;
const HEIGHT = 1200;

const map = [
  ['weight-loss.webp', 'public/images/Medical Weight Loss Programs.jpg'],
  ['mens-health.webp', 'public/images/testosterone therapy.jpg'],
  ['remote-monitoring.webp', 'public/images/remote patien monitoring.jpeg'],
  ['iv-therapy.webp', 'public/images/IV Therapy.jpg'],
  ['primary-transitional.webp', 'public/images/Primary Care.jpg'],
];

await mkdir('public/images/hero', { recursive: true });

for (const [out, src] of map) {
  await sharp(src)
    .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'centre' })
    .webp({ quality: 75 })
    .toFile(`public/images/hero/${out}`);
  console.log('wrote', out);
}
