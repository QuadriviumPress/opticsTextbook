const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { digest, outputs, transfer } = require('../build/print-cache');
const { runMystCommand } = require('../shared-utils');
const { parseMystOutput } = require('../validation/validate-references');

test('capture successful diagnostics and subprocess failures', () => {
  const result = runMystCommand([process.execPath, '-e', 'console.error("diagnostic")']);
  expect(result.stderr.trim()).toBe('diagnostic');
  expect(result.returnCode).toBe(0);
  expect(runMystCommand([process.execPath, '-e', 'process.exit(3)']).returnCode).toBe(3);
  const issues = parseMystOutput({ buildOutput: '', buildErrors: 'WARNING missing image',
    checkOutput: '', checkErrors: 'WARNING link not found' });
  expect(issues.missingFigures).toHaveLength(1);
  expect(issues.externalLinkErrors).toHaveLength(1);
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
    expect(() => transfer('restore', 'cache', digest(['image.png']))).toThrow();
    fs.unlinkSync('exports/a.pdf');
    transfer('restore', 'cache', id);
    expect(fs.readFileSync('exports/a.pdf', 'utf8')).toBe('original');
    fs.writeFileSync('cache/exports/a.pdf', 'corrupt');
    expect(() => transfer('restore', 'cache', id)).toThrow();
    fs.unlinkSync('cache/exports/a.pdf');
    expect(() => transfer('restore', 'cache', id)).toThrow();
    fs.appendFileSync('content/Downloads.md', '[extra](../exports/b.pdf)');
    expect(outputs).toThrow();
  } finally {
    process.chdir(root);
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
