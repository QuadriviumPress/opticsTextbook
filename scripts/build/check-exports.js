// MyST can exit successfully after a failed compiler or image conversion.
const fs = require('fs');
const { parse } = require('yaml');
const { checkDocx } = require('@quadriviumpress/myst-tools/check-docx');

async function check(format) {
  const { project } = parse(fs.readFileSync('myst.yml', 'utf8'));
  const outputs = project.exports.filter(entry => entry.format === format);
  if (!outputs.length) throw new Error('No configured exports for ' + format);
  for (const { output } of outputs) {
    if (format === 'docx') {
      await checkDocx(output);
      continue;
    }
    const data = fs.readFileSync(output);
    if (data.subarray(0, 5).toString() !== '%PDF-' || !data.subarray(-1024).includes('%%EOF')) {
      throw new Error('Incomplete export at ' + output);
    }
  }
  console.log('Verified ' + outputs.length + ' ' + format + ' files.');
}

Promise.all(process.argv.slice(2).map(check)).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
