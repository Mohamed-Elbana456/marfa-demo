// v2: a deliberately broken version, used to test rollback in MARFA.
const http = require('node:http');

const VERSION = 'v2';
const PORT = process.env.PORT || 3000;

http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('ok');
  }
  res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<!doctype html><html><body style="background:#200;color:#f88;font-family:monospace;padding:40px">'
    + '<h1>MARFA demo v2 — this build is broken</h1><p>Deploy v2 on purpose, then roll back to v1.</p></body></html>');
}).listen(PORT, () => console.log(`[demo ${VERSION}] listening on port ${PORT} (broken on purpose)`));
