const fs = require('fs');
const bundle = fs.readFileSync('bundle.js', 'utf8');

const urls = bundle.match(/https:\/\/[^"'\s\)]+/g) || [];
const unique = [...new Set(urls)];
console.log('Total URLs found:', unique.length);
unique.forEach(u => console.log(u));
