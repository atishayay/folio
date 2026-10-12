// Wraps the packaged app in dist/Folio-<version>-<arch>.dmg, with an Applications
// shortcut to drag it onto. Run with `npm run dmg`, which packages first.
// Pass an arch (`node scripts/make-dmg.js x64`) to wrap a build made for another one.
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { productName, version } = require('../package.json');

const arch = process.argv[2] || process.arch;
const dist = path.join(__dirname, '..', 'dist');
const app = path.join(dist, `${productName}-darwin-${arch}`, `${productName}.app`);
if (!fs.existsSync(app)) {
  console.error(`${app} doesn't exist. Run \`npm run package\` first.`);
  process.exit(1);
}

const staging = fs.mkdtempSync(path.join(os.tmpdir(), 'folio-dmg-'));
fs.chmodSync(staging, 0o755); // becomes the volume's root; mkdtemp makes it owner-only
try {
  // ditto keeps the bundle's symlinks and code signature intact; cp -R can break both.
  execFileSync('ditto', [app, path.join(staging, `${productName}.app`)]);
  fs.symlinkSync('/Applications', path.join(staging, 'Applications'));
  const dmg = path.join(dist, `${productName}-${version}-${arch}.dmg`);
  // ULMO (LZMA) is about a third smaller than UDZO (zlib), at the cost of a slower
  // build. It needs macOS 10.15+, older than any macOS that Electron still supports.
  execFileSync(
    'hdiutil',
    ['create', '-volname', productName, '-srcfolder', staging, '-fs', 'HFS+', '-format', 'ULMO', '-ov', dmg],
    { stdio: 'inherit' },
  );
  console.log(dmg);
} finally {
  fs.rmSync(staging, { recursive: true, force: true });
}
