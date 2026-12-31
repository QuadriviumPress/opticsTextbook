const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { zipSync, strToU8 } = require('fflate');
const sharp = require('sharp');

const validator = require.resolve('../build/check-exports');
const document = { 'word/document.xml': strToU8('<document/>') };
const media = 'word/media/figure.png';

function validate(...chapters) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'optics-docx-'));
  try {
    const outputs = chapters.map((files, index) => {
      const output = 'chapter-' + index + '.docx';
      fs.writeFileSync(path.join(cwd, output), zipSync(files));
      return { format: 'docx', output };
    });
    fs.writeFileSync(path.join(cwd, 'myst.yml'), JSON.stringify({ project: { exports: outputs } }));
    return spawnSync(process.execPath, [validator, 'docx'], { cwd, encoding: 'utf8' });
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true });
  }
}

test('check each document even when chapters share identical images', async () => {
  const png = await sharp({ create: { width: 8, height: 8, channels: 3, background: 'blue' } }).png().toBuffer();
  const chapter = { ...document, [media]: png };
  const valid = validate(chapter, chapter);
  assert.equal(valid.status, 0);
  assert.ok(valid.stdout.includes('Verified 2 docx files.'));
  const missing = validate(chapter, { [media]: png });
  assert.equal(missing.status, 1);
  assert.ok(missing.stderr.includes('Missing document in chapter-1.docx'));
});

test('reject late pixel corruption even when the header and media name look valid', async () => {
  const pixels = Buffer.alloc(512 * 512 * 3);
  for (let i = 0; i < pixels.length; i++) pixels[i] = (i * 31 + (i >>> 7)) & 255;
  const png = await sharp(pixels, { raw: { width: 512, height: 512, channels: 3 } }).png().toBuffer();
  const truncated = png.subarray(0, -100);
  assert.equal((await sharp(truncated).metadata()).width, 512);
  const result = validate({ ...document, [media]: png }, { ...document, [media]: truncated });
  assert.equal(result.status, 1);
  assert.ok(result.stderr.includes('Unreadable image in chapter-1.docx at ' + media));
});
