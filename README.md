# Hura Ba Gau Seva Sansthan (`hura-ba-gaushala`)

Static HTML, CSS, and zero-dependency vanilla JavaScript web project extracted from `hura-ba-gaushala.zip`.

## Project Files

- `index.html` — Main bilingual webpage
- `styles.css` — Page styles
- `app.js` — Interactive logic (Hindi/English switcher, donation chips, live Aabhar-Patra preview, copy helpers, WhatsApp message builder, QR modal)
- `assets/` — Images (`logo.png`, `hero-gausevak.jpg`, `kalash.png`, `donation-qr.png`)
- `package.json` & `server.js` — Zero-dependency Node.js static file server setup

## How to Run / Rerun

From the project folder:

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

Press `Ctrl + C` in the terminal to stop the server.
