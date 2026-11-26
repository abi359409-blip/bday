const fs = require('fs');
const bundle = fs.readFileSync('bundle.js', 'utf8');

const gnIndex = bundle.indexOf('function gn()');
console.log(bundle.slice(gnIndex, gnIndex + 3000));
