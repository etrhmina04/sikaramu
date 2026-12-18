const fs = require('fs');
const path = require('path');

const root = __dirname;
const distDir = path.join(root, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const cssHtml = fs.readFileSync(path.join(root, 'css.html'), 'utf8');
const jsHtml = fs.readFileSync(path.join(root, 'js.html'), 'utf8');
const gasApiUrl = process.env.GAS_API_URL || '';

const envScript = '<script>window.SIKARAMU_GAS_API_URL = ' + JSON.stringify(gasApiUrl) + ';</script>\n';

const merged = indexHtml
  .replace(/<\?!=\s*include\(['"]css['"]\);\s*\?>/g, () => cssHtml)
  .replace(/<\?!=\s*include\(['"]js['"]\);\s*\?>/g, () => envScript + jsHtml);

fs.writeFileSync(path.join(distDir, 'index.html'), merged, 'utf8');

const staticAssets = ['favicon.svg', 'favicon.ico', 'favicon-16x16.png', 'favicon-32x32.png', 'favicon-192x192.png', 'apple-touch-icon.png'];
for (const asset of staticAssets) {
  const srcPath = path.join(root, asset);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, path.join(distDir, asset));
  }
}

console.log('Built dist/index.html and copied favicon assets successfully.');
