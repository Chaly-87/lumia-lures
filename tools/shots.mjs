// Real screenshots of Lumia Lures: serves game/ locally, opens each deterministic
// ?shot= scene in headless Chromium (Playwright) and captures the canvas as JPEG.
// Usage: node tools/shots.mjs   (playwright-core + a Chromium build must be present)
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const gameDir = join(root, 'game');
const shotsDir = join(root, 'screenshots');

function findChromium() {
  const cache = join(process.env.HOME || '', '.cache', 'ms-playwright');
  if (existsSync(cache)) {
    for (const d of readdirSync(cache).sort().reverse()) {
      for (const rel of ['chrome-linux/headless_shell', 'chrome-linux/chrome', 'chrome-headless-shell-linux64/chrome-headless-shell']) {
        const p = join(cache, d, rel);
        if (existsSync(p)) return p;
      }
    }
  }
  if (existsSync('/opt/meta-chromium/chrome')) return '/opt/meta-chromium/chrome';
  throw new Error('no Chromium build found');
}

const server = createServer((req, res) => {
  const path = (req.url || '/').split('?')[0];
  const file = join(gameDir, path === '/' ? 'index.html' : path);
  try {
    const body = readFileSync(file);
    res.writeHead(200, { 'content-type': file.endsWith('.html') ? 'text/html' : 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404).end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const scenes = [
  ['1-line-fish.jpg', 'fight'],
  ['2-catch.jpg', 'catch'],
  ['3-day-log-shop.jpg', 'log'],
  ['4-title.jpg', 'title'],
];
const exe = findChromium();
console.log('chromium:', exe);
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--disable-gpu'] });
const page = await browser.newPage({ viewport: { width: 1024, height: 664 } });
for (const [name, shot] of scenes) {
  await page.goto(`http://127.0.0.1:${port}/index.html?shot=${shot}`, { waitUntil: 'load' });
  await page.waitForTimeout(600);
  const el = await page.$('#game');
  await el.screenshot({ path: join(shotsDir, name), type: 'jpeg', quality: 88 });
  console.log('wrote screenshots/' + name);
}
await browser.close();
server.close();
