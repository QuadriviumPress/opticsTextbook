const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '../..');

// Without a local placeholder, every PDF and Word export downloads the
// provider's screenshot, which is slow and can crash MyST.
test('simulations use saved screenshots', () => {
  const remote = [];
  let count = 0;
  for (const file of fs.readdirSync(path.join(ROOT, 'content'), { recursive: true })) {
    if (!file.endsWith('.md')) continue;
    const text = fs.readFileSync(path.join(ROOT, 'content', file), 'utf8');
    for (const [, id, body] of text.matchAll(/^`{3,}\{(?:openlyceum|phet|phet-legacy|simulation)\} *(\S+)\n([\s\S]*?)^`{3,}$/gm)) {
      count++;
      const image = body.match(/^:placeholder: \/(\S+)$/m)?.[1];
      if (!/^:no-placeholder:/m.test(body) && !(image && fs.existsSync(path.join(ROOT, image)))) {
        remote.push(`${file}: ${id}`);
      }
    }
  }
  assert.ok(count > 0);
  assert.deepEqual(remote, []);
});
