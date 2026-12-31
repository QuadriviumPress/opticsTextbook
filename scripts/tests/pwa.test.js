const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');
const sharp = require('sharp');

const root = path.resolve(__dirname, '../..');
for (const base of ['/', '/opticsTextbook', '/opticsTextbook/']) test('install Optics offline assets under ' + base, async () => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'optics-pwa-'));
  const output = path.join(cwd, '_build/html');
  const scope = base.endsWith('/') ? base : base + '/';
  try {
    fs.mkdirSync(output, {recursive: true});
    for (const file of ['myst.yml', 'images/logo.png', 'scripts/site-check.json']) {
      fs.mkdirSync(path.dirname(path.join(cwd, file)), {recursive: true});
      fs.copyFileSync(path.join(root, file), path.join(cwd, file));
    }
    const page = path.join(output, 'index.html');
    fs.writeFileSync(page, '<html><head></head><body>Optics</body></html>');
    const install = () => execFileSync(process.execPath, [path.join(root, 'node_modules/@quadriviumpress/myst-tools/cli.mjs'), 'pwa'],
      {cwd, env: {...process.env, BASE_URL: base}});
    install();
    const html = fs.readFileSync(page, 'utf8');
    install();
    assert.equal(fs.readFileSync(page, 'utf8'), html);
    assert.ok(html.includes(scope + 'manifest.webmanifest'));
    assert.ok(html.includes(scope + 'service-worker.js'));
    const manifest = JSON.parse(fs.readFileSync(path.join(output, 'manifest.webmanifest')));
    assert.partialDeepStrictEqual(manifest, {scope, start_url: scope, display: 'standalone', theme_color: '#1e40af'});
    assert.match(manifest.name, /optics/i);
    assert.equal(manifest.icons.length, 4);
    for (const icon of manifest.icons) {
      assert.equal(icon.src.startsWith(scope), true);
      const {width, height} = await sharp(path.join(output, icon.src.slice(scope.length))).metadata();
      assert.equal(icon.sizes, width + 'x' + height);
    }
    assert.deepEqual(fs.readFileSync(path.join(output, 'service-worker.js'), 'utf8'), fs.readFileSync(path.join(root, 'node_modules/@quadriviumpress/myst-tools/pwa/service-worker.js'), 'utf8'));
    const offline = fs.readFileSync(path.join(output, 'offline.html'), 'utf8');
    assert.ok(offline.includes('<title>Offline</title>'));
    assert.ok(offline.includes('#1e40af'));
    assert.ok(offline.includes(scope + 'manifest.webmanifest'));
  } finally {
    fs.rmSync(cwd, {recursive: true, force: true});
  }
});
