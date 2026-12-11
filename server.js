// A tiny demo app: it prints the GREETING environment variable, so a change to
// that variable in MARFA is visible on the page.
const http = require('node:http');

const VERSION = 'v1';
const PORT = process.env.PORT || 3000;
const greeting = process.env.GREETING || '(GREETING is not set)';
const started = new Date().toISOString();

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('ok');
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html>
<html lang="en" dir="ltr"><head><meta charset="utf-8"><title>MARFA demo ${VERSION}</title></head>
<body style="margin:0;height:100vh;display:grid;place-items:center;background:#0d0d0d;color:#e3e3e3;font-family:ui-sans-serif,system-ui,sans-serif">
  <div style="text-align:center">
    <h1 style="margin:0 0 6px;font-size:1.6rem">MARFA demo ${VERSION}</h1>
    <p style="margin:0;font-family:ui-monospace,monospace;color:#968dfa">GREETING = ${greeting}</p>
    <p style="margin:10px 0 0;color:#8f8f8f;font-size:13px;font-family:ui-monospace,monospace">pid ${process.pid} · started ${started}</p>
  </div>
</body></html>`);
});

server.listen(PORT, () => {
  console.log(`[demo ${VERSION}] listening on port ${PORT}`);
  console.log(`[demo ${VERSION}] GREETING = ${greeting}`);
});
