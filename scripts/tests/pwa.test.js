const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');
const sharp = require('sharp');

const root = path.resolve(__dirname, '../..');
test.each(['/', '/opticsTextbook', '/opticsTextbook/'])('install Optics offline assets under %s', async base => {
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
    expect(fs.readFileSync(page, 'utf8')).toBe(html);
    expect(html).toContain(scope + 'manifest.webmanifest');
    expect(html).toContain(scope + 'service-worker.js');
    const manifest = JSON.parse(fs.readFileSync(path.join(output, 'manifest.webmanifest')));
    expect(manifest).toMatchObject({scope, start_url: scope, display: 'standalone', theme_color: '#1e40af'});
    expect(manifest.name).toMatch(/optics/i);
    expect(manifest.icons).toHaveLength(4);
    for (const icon of manifest.icons) {
      expect(icon.src.startsWith(scope)).toBe(true);
      const {width, height} = await sharp(path.join(output, icon.src.slice(scope.length))).metadata();
      expect(icon.sizes).toBe(width + 'x' + height);
    }
    expect(fs.readFileSync(path.join(output, 'service-worker.js'), 'utf8'))
      .toEqual(fs.readFileSync(path.join(root, 'node_modules/@quadriviumpress/myst-tools/pwa/service-worker.js'), 'utf8'));
    const offline = fs.readFileSync(path.join(output, 'offline.html'), 'utf8');
    expect(offline).toContain('<title>Offline</title>');
    expect(offline).toContain('#1e40af');
    expect(offline).toContain(scope + 'manifest.webmanifest');
  } finally {
    fs.rmSync(cwd, {recursive: true, force: true});
  }
});
