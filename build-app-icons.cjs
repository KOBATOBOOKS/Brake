const fs = require('node:fs');
const path = require('node:path');
const sharp = require('C:/Users/yukih/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');

(async () => {
  const svg = fs.readFileSync(path.join(__dirname, 'app-icon.svg'));
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'manifest.webmanifest'), 'utf8'));
  for (const icon of manifest.icons) icon.src = icon.src.split('?')[0] + '?v=20261222';
  const dist = path.join(__dirname, 'dist');
  fs.writeFileSync(path.join(dist, 'app-icon.svg'), svg);
  for (const dir of [__dirname, dist]) {
    fs.writeFileSync(path.join(dir, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');
  }
  for (const size of [180, 192, 512]) {
    // Leave room for launcher masks and fill the corners on home-screen icons.
    const inset = size === 512 ? 56 : 0;
    let image = sharp(svg).resize(size - 2 * inset);
    if (inset) image = image.extend({top: inset, bottom: inset, left: inset, right: inset, background: '#d9f2eb'});
    if (size !== 192) image = image.flatten({background: '#d9f2eb'});
    const png = await image.png().toBuffer();
    for (const dir of [__dirname, dist]) fs.writeFileSync(path.join(dir, 'icon-' + size + '.png'), png);
  }
})();
