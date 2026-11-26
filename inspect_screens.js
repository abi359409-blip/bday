const fs = require('fs');

const bundle = fs.readFileSync('bundle.js', 'utf8');

// Let's find all function declarations or screen components in bundle.js
// Look for where the screens are rendered:
// Look for `welcome` component, `cake` component, `lock` component, etc.

const screens = ["welcome","lock","reveal","begin","balloonPop","makeAWish","cake","cakeSlice","memories","letters","cameraReveal","quiz","matchGame","scratchCard","storyIntro","videoStories","final"];

screens.forEach(sc => {
  const idx = bundle.indexOf(`"${sc}"`);
  console.log(`Screen "${sc}" found at:`, idx);
});

// Let's search for the main router/switch component that uses screen name
const mainComponent = bundle.slice(bundle.lastIndexOf('function gn()'));
console.log('\nMain Component snippet (first 1000 chars):');
console.log(mainComponent.slice(0, 1000));
