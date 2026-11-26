const fs = require('fs');

let bundle = fs.readFileSync('bundle.js', 'utf8');

// Replace all media.alwaysyou.in/template-assets URLs with ./assets/
bundle = bundle.replace(/https:\/\/media\.alwaysyou\.in\/template-assets\/birthday-special\/([a-zA-Z0-9_\-\.]+)/g, './assets/$1');

// Replace templates vendor url with ./alwaysyou-templates.js
bundle = bundle.replace(/https:\/\/media\.alwaysyou\.in\/template-bundles\/vendor\/alwaysyou-templates@[a-zA-Z0-9_\-\.]+\.js/g, './alwaysyou-templates.js');

fs.writeFileSync('bundle.local.js', bundle, 'utf8');
console.log('Created bundle.local.js successfully!');
