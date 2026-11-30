import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const W = 'https://static.wixstatic.com/media/';
const images = [
  ['hero.jpg', W + 'c5947c_5ede21d3afb945b88f11590de8f8ea3f~mv2.png'],
  ['weight-loss.jpg', W + 'c5947c_a64e9bef21834853add76e6071dfdb42~mv2.png'],
  ['mens-health.jpg', W + 'c5947c_5b3c0dd744d14d74897081c0eb531bc0~mv2.jpg'],
  ['iv-therapy.jpg', W + 'c5947c_53c3152322484aba8c3a8e312a5b0488~mv2.jpg'],
  ['primary-care.jpg', W + 'c5947c_5ede21d3afb945b88f11590de8f8ea3f~mv2.png'],
  ['clinic.jpg', W + 'c5947c_a3ede859582143fbb81ce4775f1eb29d~mv2.webp'],
  ['city.jpg', W + 'c5947c_9b385bd1a2bb4534b8d4f75dc5952296~mv2.webp'],
];

await mkdir('public/images/sections', { recursive: true });

for (const [name, url] of images) {
  const res = await fetch(url);
  if (!res.ok) {
    console.error('fetch failed', name, res.status);
    continue;
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  await sharp(buffer)
    .resize(1600, 1200, { fit: 'cover', position: 'attention' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`public/images/sections/${name}`);
  console.log('wrote', name);
}
