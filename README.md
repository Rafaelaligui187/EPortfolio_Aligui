# Portfolio Website

This repository contains a simple portfolio website based on a design. Open `index.html` in a browser to view it locally.

How to view locally:
- Option 1: Double-click `index.html` to open in your browser.
- Option 2 (recommended): Use a local HTTP server for correct file handling (especially for fonts/PDFs).
  - Python 3: `python -m http.server 8000` then open `http://localhost:8000`

Add more certificates:
- Drop certificate files (images or PDFs) into `assets/certificates`.
- To display them on the site, add a matching block in the `.cert-gallery` in `index.html` (see existing examples for image and PDF).

If you'd like, I can add a small script to auto-generate the gallery from a `list.json` file in the certificates folder.

Auto-generation instructions:
- Run the generator to create or update `assets/certificates/list.json`:
  - Make sure you have Node.js installed (https://nodejs.org)
  - From the project root run: `node scripts/generate-certs.js`
  - This writes `assets/certificates/list.json` with all files in `assets/certificates`.
- After generating, open `index.html` on a local server (recommended) to see the gallery.

Notes:
- The site also tries to load `assets/certificates/list.json` directly in the browser; if you prefer not to run the script, you can hand-edit that JSON file.
- Serving the site over `http://` (e.g., `python -m http.server`) avoids CORS/file restrictions when fetching the JSON.

Responsive notes:
- The site is responsive and includes a **mobile navigation (hamburger)** that appears on small screens (≤ 900px). Use the hamburger to open/close the menu on mobile.
- Additional small-screen tweaks were added to improve readability (reduced padding, font-size adjustments).