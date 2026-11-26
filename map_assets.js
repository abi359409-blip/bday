const fs = require('fs');
const bundle = fs.readFileSync('bundle.js', 'utf8');

// Find asset definitions
const assetMatches = bundle.match(/var\s+([a-zA-Z0-9_$]+)\s*=\s*\{\s*src\s*:\s*([^,]+)/g) || [];
console.log('Asset matches:', assetMatches.slice(0, 30));

// Also let's inspect where the assets are used in the components!
const urls = [
  "d0f14a2b58b0.webp",
  "6655c2739b61.webp",
  "485e4628b9ce.webp",
  "7e0071ea2bf5.webp",
  "19e1f36b553a.webp",
  "0d5812835c70.webp",
  "a06e32a4daaa.webp",
  "3647d2af48b5.webp",
  "2df12397a4cb.webp",
  "b23de8cdd60e.webp",
  "275a095367a2.webp",
  "88f9c8acb770.webp",
  "7b9385c0557d.webp",
  "2720b1fd6a3f.webp",
  "9a4e168700de.webp",
  "37250eeea92a.webp",
  "5d471efaba1c.webp",
  "178fba8bd56f.webp",
  "3b2a4d77e7ab.webp",
  "e6d1acc2ac8b.mp3"
];

urls.forEach(u => {
  const hash = u.split('.')[0];
  const idx = bundle.indexOf(hash);
  if (idx !== -1) {
    const context = bundle.slice(Math.max(0, idx - 80), idx + 120);
    console.log(`\nAsset ${u}:`);
    console.log(context);
  }
});
