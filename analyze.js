const fs = require('fs');
const bundle = fs.readFileSync('bundle.js', 'utf8');

// Search for screens or navigation
const matches = bundle.match(/\["([^"]+)"(,\s*"([^"]+)")*\]/g);
console.log('Sample string arrays:');
if (matches) {
  matches.forEach(m => {
    if (m.includes('cake') || m.includes('gift') || m.includes('intro') || m.includes('letter') || m.includes('quiz') || m.includes('photo')) {
      console.log(m);
    }
  });
}

// Find imported functions from @alwaysyou/templates
console.log('\nSearch for navigation call:');
const navIndex = bundle.indexOf('jr('); // from bundle.js: import { ... useNavigation as jr }
if (navIndex !== -1) {
  console.log(bundle.slice(Math.max(0, navIndex - 100), navIndex + 200));
}

// Search for screens list in the whole bundle
const screensListMatch = bundle.match(/\[\s*(?:"[a-zA-Z_-]+"\s*,\s*)+"[a-zA-Z_-]+"\s*\]/g);
console.log('\nAll string lists:', screensListMatch);

