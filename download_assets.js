const fs = require('fs');
const path = require('path');
const https = require('https');

const assetsDir = path.join(__dirname, 'assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

const urls = [
  "https://media.alwaysyou.in/template-assets/birthday-special/d0f14a2b58b0.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/6655c2739b61.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/485e4628b9ce.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/7e0071ea2bf5.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/19e1f36b553a.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/0d5812835c70.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/a06e32a4daaa.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/3647d2af48b5.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/2df12397a4cb.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/b23de8cdd60e.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/275a095367a2.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/88f9c8acb770.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/7b9385c0557d.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/2720b1fd6a3f.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/9a4e168700de.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/37250eeea92a.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/5d471efaba1c.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/178fba8bd56f.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/3b2a4d77e7ab.webp",
  "https://media.alwaysyou.in/template-assets/birthday-special/e6d1acc2ac8b.mp3"
];

function download(url) {
  return new Promise((resolve, reject) => {
    const filename = path.basename(url);
    const dest = path.join(assetsDir, filename);
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed ${url}: ${res.statusCode}`));
        return;
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log('Downloaded:', filename);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

(async () => {
  for (const url of urls) {
    try {
      await download(url);
    } catch (e) {
      console.error(e.message);
    }
  }
  console.log('Done downloading assets!');
})();
