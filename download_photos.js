const fs = require('fs');
const path = require('path');
const https = require('https');

const photos = [
  "https://i.pinimg.com/736x/75/90/40/759040e700f397115793db016ccfda3f.jpg", // coverPhoto
  "https://i.pinimg.com/736x/b8/57/e5/b857e575838bbff67aa76a20aff16c24.jpg", // cameraPhoto
  "https://i.pinimg.com/736x/52/eb/72/52eb729fe6b699d9b908a68ae7be05c9.jpg", // scratchPhoto
  "https://i.pinimg.com/736x/bf/5c/b3/bf5cb376d2fa51875da8c9e746956cbd.jpg",
  "https://i.pinimg.com/736x/f2/7e/3d/f27e3df144f288ff857e681cf46a9d6c.jpg",
  "https://i.pinimg.com/736x/2b/c2/db/2bc2dbcbd68a65ce451b47b62cc1630a.jpg",
  "https://i.pinimg.com/736x/02/de/89/02de89c08f2b57c3c5edab0cfbc927b4.jpg",
  "https://i.pinimg.com/736x/a5/04/0e/a5040e36c48b95cae4858231528979e2.jpg",
  "https://i.pinimg.com/736x/86/a6/38/86a6381f5c59dc9da9255b3c90c66cba.jpg",
  "https://i.pinimg.com/736x/1a/2e/5e/1a2e5eb05d32552f8664b6295e3c30c4.jpg",
  "https://i.pinimg.com/736x/9f/01/ae/9f01ae1bdc2a76c93d236e27e7f7f206.jpg",
  "https://i.pinimg.com/736x/5a/ce/ba/5acebadd4da1ed5f8dae3650112bb2b9.jpg",
  "https://i.pinimg.com/736x/d1/f7/c5/d1f7c50df979467af9da6c394e794d22.jpg",
  "https://i.pinimg.com/736x/90/92/52/909252fc5a23aee1d1c2a9ad25894e3b.jpg",
  "https://i.pinimg.com/736x/e0/16/00/e016003ee92069ad62e4b88ef91f68f2.jpg",
  "https://i.pinimg.com/1200x/a9/f8/8f/a9f88f7ae13663d2d6a37aa72de8f939.jpg",
  "https://i.pinimg.com/736x/30/d5/75/30d57555b20fc063373c1e9342b3133c.jpg",
  "https://i.pinimg.com/736x/66/e2/a8/66e2a8d5760907672321518feed7791e.jpg"
];

const dir = path.join(__dirname, 'assets', 'photos');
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
        console.log('Saved photo:', filename);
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
  for (let i = 0; i < photos.length; i++) {
    const url = photos[i];
    const ext = path.extname(url.split('?')[0]) || '.jpg';
    const filename = `photo_${i}${ext}`;
    await download(url, filename);
  }
  console.log('All photos downloaded!');
})();
