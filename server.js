'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { priceLabel } = require('./lib/pricing');

const PORT = 4173;
const PUBLIC_DIR = path.join(__dirname, 'public');

const MENU = [
  { title: 'Classic lemonade', priceCents: 250 },
  { title: 'Pink lemonade', priceCents: 300 },
  { title: 'Ginger fizz', priceCents: 350 },
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function serveStatic(req, res) {
  const urlPath = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  const filePath = path.join(PUBLIC_DIR, path.normalize(urlPath));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found: ' + urlPath);
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream',
    });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  try {
    if (req.url === '/api/menu') {
      const items = MENU.map((item) => ({
        name: item.title.toUpperCase(),
        label: priceLabel(item.priceCents),
      }));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ items }));
      return;
    }
    serveStatic(req, res);
  } catch (err) {
    console.error('[server] request failed:', err.stack);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'internal server error' }));
  }
});

server.listen(PORT, () => {
  console.log('Lemonade stand running on http://localhost:' + PORT);
});
