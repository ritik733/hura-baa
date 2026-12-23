# Hura Ba Gau Seva Sansthan (`hura-ba-gaushala`)

Static HTML, CSS, and zero-dependency vanilla JavaScript web project extracted from `hura-ba-gaushala.zip`.

## Project Files

- `index.html` — Main bilingual webpage + native `<dialog>` full gallery view
- `styles.css` — Page and gallery carousel/dialog styles
- `app.js` — Interactive logic (Hindi/English switcher, gallery carousel & full gallery view, donation chips, live Aabhar-Patra preview, copy helpers, WhatsApp message builder, QR modal)
- `assets/` — Brand images (`logo.png`, `hero-gausevak.jpg`, `kalash.png`, `donation-qr.png`)
- `assets/gallery/` — Drop your numbered gallery photos here (`0001` through `0010`, e.g. `0001.jpg`, `0002.jpg`, ..., `0010.jpg`)
- `assets/placeholders/` — Theme-matched SVG fallback artwork (`0001.svg`–`0010.svg`) used when `assets/gallery/` has fewer than 5 photos
- `package.json` & `server.js` — Zero-dependency Node.js static file server + dynamic `/gallery-manifest.json` endpoint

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

## How to Run / Rerun

```powershell
cd C:\Users\ritik\.gemini\antigravity\scratch\hura-ba-gaushala
npm start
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
