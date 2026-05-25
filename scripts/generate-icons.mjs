/**
 * Generates PNG icons from the SVG source for PWA installability.
 * Run once: node scripts/generate-icons.mjs
 */
import sharp from 'sharp';
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '..', 'public', 'icons');

// Inline SVG with decoded colours (SVG files use %23 encoding which sharp can't parse)
const svgSource = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192">
  <rect width="192" height="192" rx="40" fill="#09090b"/>
  <rect x="56" y="56" width="80" height="80" rx="12" fill="none" stroke="#22c55e" stroke-width="8"/>
  <line x1="56" y1="96" x2="136" y2="96" stroke="#22c55e" stroke-width="4"/>
  <line x1="96" y1="56" x2="96" y2="136" stroke="#22c55e" stroke-width="4"/>
</svg>`;

const svgBuffer = Buffer.from(svgSource);

const icons = [
  { file: 'icon-192.png', size: 192 },
  { file: 'icon-512.png', size: 512 },
  { file: 'apple-touch-icon.png', size: 180 },
];

for (const { file, size } of icons) {
  const dest = join(outDir, file);
  await sharp(svgBuffer)
    .resize(size, size)
    .png()
    .toFile(dest);
  console.log(`✓ Generated ${file} (${size}×${size})`);
}

console.log('\nAll icons generated in public/icons/');
