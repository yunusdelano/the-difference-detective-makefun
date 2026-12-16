// Local preview server for The Difference Detective.
//
//   node serve.ts            -> http://localhost:8080
//   PORT=3000 node serve.ts  -> http://localhost:3000
//
// Standard library only. It serves the game/ directory exactly the way the
// bounty gate imagines it: game/ is the static root, so game/index.html is
// the front page and every asset resolves inside game/. Nothing here is part
// of the hand-in; main.ts is the program the grader runs.

import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const gameRoot = resolve(fileURLToPath(new URL('./game/', import.meta.url)));
const port = Number(process.env.PORT ?? 8080);

const mimeTypes: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const wanted = decodeURIComponent(url.pathname);
  const relative = wanted === '/' ? 'index.html' : wanted.replace(/^\/+/, '');
  // Resolve inside game/ and refuse anything that climbs out of it.
  const filePath = normalize(join(gameRoot, relative));
  if (filePath !== gameRoot && !filePath.startsWith(gameRoot + sep)) {
    res.writeHead(403, { 'content-type': 'text/plain' }).end('forbidden\n');
    return;
  }
  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    res.writeHead(404, { 'content-type': 'text/plain' }).end(`not found: ${wanted}\n`);
    return;
  }
  res.writeHead(200, {
    'content-type': mimeTypes[extname(filePath).toLowerCase()] ?? 'application/octet-stream',
    'cache-control': 'no-store',
  });
  createReadStream(filePath).pipe(res);
});

server.listen(port, () => {
  console.log(`The Difference Detective at http://localhost:${port} (serving game/)`);
});
