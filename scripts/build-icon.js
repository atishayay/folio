// Renders assets/icon.svg to assets/icon.png (1024px) and assets/icon.icns.
// Run with `npm run icon`; Electron rasterizes and resizes, macOS's iconutil packs the .icns.
const { app, BrowserWindow } = require('electron');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const assets = path.join(__dirname, '..', 'assets');
const svg = fs.readFileSync(path.join(assets, 'icon.svg'), 'utf8');
const png = path.join(assets, 'icon.png');

app.dock?.hide();
app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: 1024,
    height: 1024,
    show: false,
    frame: false,
    transparent: true,
    webPreferences: { offscreen: true },
  });
  const html = `<html><body style="margin:0;background:transparent">${svg}</body></html>`;
  await win.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`);
  await new Promise((r) => setTimeout(r, 300)); // let the first frame paint
  const image = await win.webContents.capturePage();
  const sized = (px) => image.resize({ width: px, height: px, quality: 'best' }).toPNG();
  fs.writeFileSync(png, sized(1024));

  const iconset = fs.mkdtempSync(path.join(os.tmpdir(), 'folio-')) + '/icon.iconset';
  fs.mkdirSync(iconset);
  for (const size of [16, 32, 128, 256, 512]) {
    for (const scale of [1, 2]) {
      const name = `icon_${size}x${size}${scale === 2 ? '@2x' : ''}.png`;
      fs.writeFileSync(path.join(iconset, name), sized(size * scale));
    }
  }
  execFileSync('iconutil', ['-c', 'icns', iconset, '-o', path.join(assets, 'icon.icns')]);
  fs.rmSync(path.dirname(iconset), { recursive: true });
  console.log('wrote assets/icon.png and assets/icon.icns');
  app.quit();
});
