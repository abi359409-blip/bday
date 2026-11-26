const fs = require('fs');
const bundle = fs.readFileSync('bundle.local.js', 'utf8');

const memIdx = bundle.indexOf('screen==="memories"');
console.log('memories router at:', memIdx);
console.log(bundle.slice(memIdx, memIdx + 300));
