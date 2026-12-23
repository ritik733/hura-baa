const fs = require('node:fs');
const path = require('node:path');

const GALLERY_FILE_RE = /^(00(?:0[1-9]|10))\.(jpg|jpeg|png|webp|avif)$/i;

/**
 * Scan assets/gallery for numbered images (0001..0010) and optional captions.json.
 */
function buildGalleryManifest(rootDir, callback) {
  const galleryDir = path.join(rootDir, 'assets', 'gallery');
  fs.readdir(galleryDir, (dirErr, entries) => {
    const items = {};
    if (!dirErr && Array.isArray(entries)) {
      const sorted = [...entries].sort((a, b) => a.localeCompare(b));
      for (const entry of sorted) {
        const match = entry.match(GALLERY_FILE_RE);
        if (match) {
          const slot = match[1];
          if (!items[slot]) {
            items[slot] = `assets/gallery/${entry}`;
          }
        }
      }
    }

    const captionsPath = path.join(galleryDir, 'captions.json');
    fs.readFile(captionsPath, 'utf8', (capErr, rawCaptions) => {
      let captions = {};
      if (!capErr && rawCaptions) {
        try {
          const parsed = JSON.parse(rawCaptions);
          if (parsed && typeof parsed === 'object') {
            captions = parsed;
          }
        } catch {
          captions = {};
        }
      }
      callback({
        items,
        count: Object.keys(items).length,
        captions,
      });
    });
  });
}

if (require.main === module) {
  const rootDir = path.resolve(__dirname, '..');
  buildGalleryManifest(rootDir, (manifest) => {
    const outPath = path.join(rootDir, 'gallery-manifest.json');
    fs.writeFileSync(outPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
    console.log(`Generated ${outPath} (${manifest.count} gallery images)`);
  });
}

module.exports = { buildGalleryManifest };
