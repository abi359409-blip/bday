const fs = require('fs');
const bundle = fs.readFileSync('bundle.js', 'utf8');

const vars = ['se', 'Ge', 'He', 'Ye', '$e', 'le', 'de', 'ce', 'pe', 'ye', 'ue', 'fe', 'Ne', 'je', 'Ve', 'Ue', 'qe', 'Xe', 'Ze', 'me'];

vars.forEach(v => {
  // Find where v is used (e.g. st(v) or src: st(v) or similar)
  let regex = new RegExp(`st\\(${v.replace('$', '\\$')}\\)`, 'g');
  let match;
  console.log(`\n=== Usage of ${v} ===`);
  while ((match = regex.exec(bundle)) !== null) {
    console.log(bundle.slice(Math.max(0, match.index - 100), Math.min(bundle.length, match.index + 120)));
  }
});
