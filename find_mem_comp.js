const fs = require('fs');
const bundle = fs.readFileSync('bundle.local.js', 'utf8');

// Find function $i(
const idx = bundle.indexOf('function $i(');
console.log('function $i at:', idx);
if (idx !== -1) {
  console.log(bundle.slice(idx, idx + 2000));
}
