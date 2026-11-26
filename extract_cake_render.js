const fs = require('fs');
const bundle = fs.readFileSync('bundle.js', 'utf8');

const dnIdx = bundle.indexOf('function dn(');
console.log('Cake rendering inside dn:');
console.log(bundle.slice(dnIdx + 2000, dnIdx + 6000));
