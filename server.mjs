import {caseRoutes, casePath} from './src/case-routes.js';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const port = Number(process.env.PORT || 5173);

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    const legacy = caseRoutes.find(route => pathname === '/' + route.legacy || pathname === '/' + route.legacy.replace('.html', ''));
    const alternate = caseRoutes.find(route => pathname === casePath(route).slice(0, -1) || pathname === casePath(route) + 'index.html');
    if (legacy || alternate) {
      response.writeHead(301, { Location: casePath(legacy || alternate) + url.search }).end();
      return;
    }
    const file = resolve(root, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
    if (!file.startsWith(resolve(root) + sep)) {
      response.writeHead(403).end();
      return;
    }
    const content = await readFile(file);
    response.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    response.end(content);
  } catch {
    response.writeHead(404).end('Página não encontrada');
  }
}).listen(port, '127.0.0.1', () => console.log(`Portfólio em http://127.0.0.1:${port}`));
