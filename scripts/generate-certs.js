// scripts/generate-certs.js
// Scans assets/certificates and generates a list.json used by the site to render the gallery.
const fs = require('fs');
const path = require('path');

const certsDir = path.join(__dirname, '..', 'assets', 'certificates');
const outFile = path.join(certsDir, 'list.json');

const imageExt = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg']);
const pdfExt = new Set(['.pdf']);

fs.readdir(certsDir, (err, files) => {
  if (err) {
    console.error('Failed to read certificates folder:', err.message);
    process.exit(1);
  }

  const list = files
    .filter(f => !f.startsWith('.'))
    .map(f => {
      const ext = path.extname(f).toLowerCase();
      let type = 'file';
      if (imageExt.has(ext)) type = 'image';
      else if (pdfExt.has(ext)) type = 'pdf';

      // encode filename for use in href (spaces and special chars)
      const encoded = encodeURIComponent(f).replace(/'/g, "%27");
      const href = `assets/certificates/${encoded}`;

      // create a human readable title
      const title = path.basename(f, ext).replace(/[_\-\%20]+/g, ' ').replace(/\s+/g, ' ').trim();

      return { file: f, href, type, title };
    });

  fs.writeFile(outFile, JSON.stringify(list, null, 2), 'utf8', (err) => {
    if (err) {
      console.error('Failed to write list.json:', err.message);
      process.exit(1);
    }
    console.log(`Wrote ${outFile} with ${list.length} items.`);
  });
});
