const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('one strict build feeds both validators and preserves failures', () => {
  const code = fs.readFileSync(require.resolve('../validation/validate-content'), 'utf8');
  for (const statuses of [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]]) {
    const html = { returnCode: statuses[0] };
    const seen = [];
    const context = { process: {}, require: name => ({
      '../shared-utils': { runMystCommand(args) {
        assert.equal(args.join(' '), 'npx myst build --html --strict --check-links');
        seen.push('build');
        return html;
      } },
      './validate-references': { main(result) { assert.equal(result, html); seen.push('references'); return statuses[1]; } },
      './validate-images': { main(result) { assert.equal(result, html); seen.push('images'); return statuses[2]; } },
    })[name] };
    vm.runInNewContext(code, context);
    assert.deepEqual(seen, ['build', 'references', 'images']);
    assert.equal(context.process.exitCode, Math.max(...statuses));
  }
});
