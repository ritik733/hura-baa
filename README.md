# Hura Ba Gau Seva Sansthan (`hura-baa`)

Static HTML, CSS, and zero-dependency vanilla JavaScript website for Hura Ba Gau Seva Sansthan, Karju (Pratapgarh, Rajasthan).

## Project Files

- `index.html` — Main bilingual webpage (About, Gallery carousel, Seva, Donation & 80G, Aabhar-Patra preview, Festivals, Committee, FAQ, Contact & Map)
- `gallery.html` — Dedicated full photo gallery page
- `styles.css` — Responsive styles and single-page print layout for the Aabhar-Patra preview
- `app.js` — Interactive logic (Hindi/English switcher, gallery carousel & full gallery view, donation chips, live Aabhar-Patra preview, copy helpers, WhatsApp message builder, QR modal)
- `assets/` — Brand images (`logo.png`, `hero-gausevak.jpg`, `kalash.png`, `donation-qr.png`)
- `assets/gallery/` — Numbered gallery photos (`0001` through `0010`, e.g. `0001.jpg`–`0010.jpg`)
- `assets/placeholders/` — Theme-matched SVG fallback artwork (`0001.svg`–`0010.svg`) used if `assets/gallery/` has fewer than 5 photos
- `package.json`, `server.js` & `scripts/gallery-manifest.js` — Zero-dependency Node.js static file server and manifest generator (`gallery-manifest.json`)

## Adding Gallery Photos (`0001`–`0010`)

Place up to 10 images (`.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif`) inside `assets/gallery/` named:

```text
0001.jpg
0002.jpg
...
0010.jpg
```

Refresh the page while running `npm start` / `node server.js`:
- If you add 5 to 10 photos (for example `0001.jpg`–`0007.jpg`), the carousel and **View All** gallery automatically show your uploaded photos with their Hindi & English captions.
- If fewer than 5 photos are in `assets/gallery/`, your uploaded photos replace their matching numbered slots and the remaining slots up to `0010` use the built-in theme placeholders.
- To customize titles/comments per photo, edit `DEFAULT_GALLERY_ITEMS` in `app.js` or add an optional `assets/gallery/captions.json`.

## How to Run

```powershell
npm start
```

Generate static `gallery-manifest.json` (used for static deployments such as Vercel):

```powershell
npm run build
```

Or run directly with Node.js:

```powershell
node server.js
```

Then open the printed URL in your browser (default: `http://127.0.0.1:3000`).

To choose a custom port in PowerShell:

```powershell
$env:PORT = 4000; npm start
```

Press `Ctrl + C` in your terminal to stop the server.
