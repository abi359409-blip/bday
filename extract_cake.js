const fs = require('fs');
const bundle = fs.readFileSync('bundle.js', 'utf8');

// Find function dn
const dnIdx = bundle.indexOf('function dn(');
console.log('function dn at:', dnIdx);
if (dnIdx !== -1) {
  console.log(bundle.slice(dnIdx, dnIdx + 2500));
}

// Find function pn
const pnIdx = bundle.indexOf('function pn(');
console.log('\nfunction pn at:', pnIdx);
if (pnIdx !== -1) {
  console.log(bundle.slice(pnIdx, pnIdx + 1500));
}
