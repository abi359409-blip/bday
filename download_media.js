const fs = require('fs');
const path = require('path');
const https = require('https');

const media = [
  { url: "https://media.alwaysyou.in/library/Navjot_Ahuja_-_Khat__Official_Audio_.mp3", name: "song.mp3" },
  { url: "https://media.alwaysyou.in/library/shahideditz___-20260830-0001.mp4", name: "story_1.mp4" },
  { url: "https://media.alwaysyou.in/library/vntemplate.in-20260830-0001.mp4", name: "story_2.mp4" },
  { url: "https://media.alwaysyou.in/library/taksh.axe-20260831-0001.mp4", name: "story_3.mp4" }
];

const dir = path.join(__dirname, 'assets', 'media');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

function download(url, filename) {
  return new Promise((resolve) => {
    const dest = path.join(dir, filename);
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        download(res.headers.location, filename).then(resolve);
        return;
      }
      if (res.statusCode !== 200) {
        console.warn(`Skipped ${url} status ${res.statusCode}`);
        file.close();
        fs.unlink(dest, () => {});
        resolve();
        return;
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log('Saved media:', filename);
        resolve();
      });
    }).on('error', (e) => {
      console.warn(`Error on ${url}:`, e.message);
      fs.unlink(dest, () => {});
      resolve();
    });
  });
}

(async () => {
  for (const item of media) {
    await download(item.url, item.name);
  }
  console.log('All media downloaded!');
})();
