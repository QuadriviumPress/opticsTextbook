// MyST can exit successfully after a failed compiler or image conversion.
const fs = require('fs');
const { parse } = require('yaml');
const { unzipSync } = require('fflate');
const sharp = require('sharp');

async function checkWord(data, output) {
  const files = unzipSync(data);
  if (!files['word/document.xml']?.length) throw new Error('Missing document in ' + output);
  for (const [name, bytes] of Object.entries(files)) {
    if (!/^word\/media\/.+/.test(name)) continue;
    try {
      // Decode every pixel, including the final rows. Metadata and thumbnails
      // can miss truncation, and we don't need the statistics from stats().
      await sharp(bytes).raw().toBuffer();
    } catch (cause) {
      throw new Error('Unreadable image in ' + output + ' at ' + name, { cause });
    }
  }
}

async function check(format) {
  const { project } = parse(fs.readFileSync('myst.yml', 'utf8'));
  const outputs = project.exports.filter(entry => entry.format === format);
  if (!outputs.length) throw new Error('No configured exports for ' + format);
  for (const { output } of outputs) {
    const data = fs.readFileSync(output);
    if (format === 'docx') {
      await checkWord(data, output);
    } else if (data.subarray(0, 5).toString() !== '%PDF-' || !data.subarray(-1024).includes('%%EOF')) {
      throw new Error('Incomplete export at ' + output);
    }
  }
  console.log('Verified ' + outputs.length + ' ' + format + ' files.');
}

Promise.all(process.argv.slice(2).map(check)).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
