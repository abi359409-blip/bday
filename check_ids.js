const fs = require('fs');
const bundle = fs.readFileSync('bundle.js', 'utf8');

const vars = ['se', 'Ge', 'He', 'Ye', '$e', 'le', 'de', 'ce', 'pe', 'ye', 'ue', 'fe', 'Ne', 'je', 'Ve', 'Ue', 'qe', 'Xe', 'Ze', 'me'];

vars.forEach(v => {
  let count = 0;
  let re = new RegExp(`\\b${v.replace('$', '\\$')}\\b`, 'g');
  let match;
  console.log(`\nUsage of identifier "${v}":`);
  while ((match = re.exec(bundle)) !== null) {
    count++;
    if (count <= 4) {
      console.log(`[${match.index}]`, bundle.slice(Math.max(0, match.index - 40), Math.min(bundle.length, match.index + 60)));
    }
  }
  console.log(`Total occurrences of ${v}: ${count}`);
});
