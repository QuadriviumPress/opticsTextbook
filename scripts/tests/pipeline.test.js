const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { digest, outputs, transfer } = require('../build/print-cache');
const { runMystCommand } = require('../shared-utils');
const { parseMystOutput } = require('../validation/validate-references');

test('capture successful diagnostics and subprocess failures', () => {
  const result = runMystCommand([process.execPath, '-e', 'console.error("diagnostic")']);
  assert.equal(result.stderr.trim(), 'diagnostic');
  assert.equal(result.returnCode, 0);
  assert.equal(runMystCommand([process.execPath, '-e', 'process.exit(3)']).returnCode, 3);
  const issues = parseMystOutput({ buildOutput: '', buildErrors: 'WARNING missing image',
    checkOutput: '', checkErrors: 'WARNING link not found' });
  assert.equal(issues.missingFigures.length, 1);
  assert.equal(issues.externalLinkErrors.length, 1);
});

test('changed inputs, damaged files and incomplete sets invalidate reuse', () => {
  const root = process.cwd();
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'optics-print-'));
  try {
    process.chdir(dir);
    fs.mkdirSync('content');
    fs.mkdirSync('exports');
    fs.writeFileSync('myst.yml', 'project: {exports: [{format: typst, output: exports/a.pdf}]}');
    fs.writeFileSync('content/Downloads.md', '[PDF](../exports/a.pdf)');
    fs.writeFileSync('exports/a.pdf', 'original');
    fs.writeFileSync('image.png', 'first');
    const id = digest(['image.png']);
    transfer('save', 'cache', id);
    fs.writeFileSync('image.png', 'edited');
    assert.throws(() => transfer('restore', 'cache', digest(['image.png'])));
    fs.unlinkSync('exports/a.pdf');
    transfer('restore', 'cache', id);
    assert.equal(fs.readFileSync('exports/a.pdf', 'utf8'), 'original');
    fs.writeFileSync('cache/exports/a.pdf', 'corrupt');
    assert.throws(() => transfer('restore', 'cache', id));
    fs.unlinkSync('cache/exports/a.pdf');
    assert.throws(() => transfer('restore', 'cache', id));
    fs.appendFileSync('content/Downloads.md', '[extra](../exports/b.pdf)');
    assert.throws(outputs);
  } finally {
    process.chdir(root);
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
