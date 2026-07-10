import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PORT = 5000;
const __dirname = dirname(fileURLToPath(import.meta.url));

const routes = {
  '/': 'index.html',
  '/custom-template.js': join('dist', 'custom-template.js'),
  '/custom-template.js.map': join('dist', 'custom-template.js.map'),
};

function contentType(filePath) {
  if (filePath.endsWith('.html')) return 'text/html; charset=utf-8';
  if (filePath.endsWith('.js')) return 'application/javascript; charset=utf-8';
  if (filePath.endsWith('.map')) return 'application/json; charset=utf-8';
  return 'application/octet-stream';
}

function runBuild() {
  return new Promise((resolve, reject) => {
    const child = spawn('node', ['esbuild.config.mjs'], {
      cwd: __dirname,
      stdio: 'inherit',
      shell: process.platform === 'win32',
    });
    child.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Build failed with exit code ${code}`));
    });
  });
}

function startWatch() {
  spawn('node', ['esbuild.config.mjs', '--watch'], {
    cwd: __dirname,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
}

await runBuild();
startWatch();

createServer((req, res) => {
  const pathname = req.url?.split('?')[0] ?? '/';
  const relativePath = routes[pathname];

  if (!relativePath) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }

  const filePath = join(__dirname, relativePath);

  if (!existsSync(filePath)) {
    res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bundle not ready — waiting for build...');
    return;
  }

  res.writeHead(200, {
    'Content-Type': contentType(relativePath),
    'Access-Control-Allow-Origin': '*',
  });
  res.end(readFileSync(filePath));
}).listen(PORT, () => {
  console.log(`Template SDK dev server: http://localhost:${PORT}`);
  console.log(`Example bundle:       http://localhost:${PORT}/custom-template.js`);
});
