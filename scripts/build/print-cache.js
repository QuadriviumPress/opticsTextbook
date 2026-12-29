// The pilot restores only an exact key into a private staging directory.
// Never expose a partial restore to the HTML builder.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { parse } = require('yaml');

function run(cmd, ...args) {
  return execFileSync(cmd, args, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }).trim();
}

function digest(files, base = '.') {
  const hash = createHash('sha256');
  for (const file of [...new Set(files)].sort()) {
    const bytes = fs.readFileSync(path.resolve(base, file));
    hash.update(JSON.stringify([file, bytes.length])).update(bytes);
  }
  return hash.digest('hex');
}

function key() {
  const files = run('git', 'ls-files', '--cached', '--others', '--exclude-standard', '-z').split('\0').filter(file =>
    file && !/^(css|js|pwa|doc|reviews|\.github)\//.test(file));
  for (const format of ['typst', 'docx']) {
    const root = '_build/templates/' + format;
    for (const item of fs.readdirSync(root, { recursive: true })) {
      const file = path.join(root, item);
      if (fs.statSync(file).isFile()) files.push(file);
    }
  }
  files.push(...run('fc-list', '--format=%{file}\\n').split('\n'));
  let pandoc;
  try {
    pandoc = run('pandoc', '--version');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    pandoc = 'absent';
  }
  const inputs = [digest(files), process.version, process.platform, process.arch,
    process.env.ImageVersion, process.env.BASE_URL, run('typst', '--version'),
    pandoc, run('npx', '--no-install', 'myst', '--version')];
  return createHash('sha256').update(JSON.stringify(inputs)).digest('hex');
}

function outputs() {
  const { project } = parse(fs.readFileSync('myst.yml', 'utf8'));
  const files = project.exports.filter(x => ['typst', 'docx'].includes(x.format)).map(x => x.output);
  const links = [...fs.readFileSync('content/Downloads.md', 'utf8').matchAll(/\]\(\.\.\/(exports\/[^)]+)\)/g)];
  if (!links.length || links.some(([, file]) => !files.includes(file))) {
    throw new Error('Download page and print outputs disagree');
  }
  return files;
}

function transfer(mode, dir, id) {
  if (!dir || !/^[a-f0-9]{64}$/.test(id)) throw new Error('Missing print cache directory or key');
  const files = outputs();
  const restore = mode === 'restore';
  const from = restore ? dir : '.';
  const to = restore ? '.' : dir;
  const manifest = path.join(dir, 'manifest.json');
  const record = JSON.stringify({ id, digest: digest(files, from) });
  if (restore && fs.readFileSync(manifest, 'utf8') !== record) throw new Error('Invalid print cache');
  for (const file of files) {
    const dest = path.join(to, file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(from, file), dest);
  }
  if (!restore) fs.writeFileSync(manifest, record);
}

if (require.main === module) {
  const [, , mode, dir, id] = process.argv;
  if (mode === 'key') console.log(key());
  else if (mode === 'restore' || mode === 'save') transfer(mode, dir, id);
  else throw new Error('Expected key, restore or save');
}
module.exports = { digest, outputs, transfer };
