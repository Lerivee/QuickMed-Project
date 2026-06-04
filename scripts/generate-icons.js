#!/usr/bin/env node
// Script to generate PWA icons - run once after setup
// Requires: npm install canvas (optional, for icon generation)
// OR manually place 192x192 and 512x512 PNG icons in public/icons/

const fs = require('fs');
const path = require('path');

// Generate simple SVG-based icons as fallback
function generateSVGIcon(size) {
  const cx = size / 2;
  const arm = size / 4;
  const thick = size / 8;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
  <rect width="${size}" height="${size}" fill="#1d4ed8"/>
  <rect x="${cx - thick}" y="${cx - arm}" width="${thick * 2}" height="${arm * 2}" fill="white"/>
  <rect x="${cx - arm}" y="${cx - thick}" width="${arm * 2}" height="${thick * 2}" fill="white"/>
</svg>`;
}

const dir = path.join(__dirname, 'public', 'icons');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

fs.writeFileSync(path.join(dir, 'icon-192.svg'), generateSVGIcon(192));
fs.writeFileSync(path.join(dir, 'icon-512.svg'), generateSVGIcon(512));
console.log('SVG icons generated in public/icons/');
console.log('For PNG icons, convert SVG to PNG manually or use a tool like sharp.');
