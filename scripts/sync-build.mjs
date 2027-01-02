import fs from 'fs';
import path from 'path';

const distDir = path.resolve('dist');
const rootDir = path.resolve('.');

// Vite builds input `dev.html` -> `dist/dev.html`; normalize to `dist/index.html` and root `index.html`
const devOut = path.join(distDir, 'dev.html');
const distIndex = path.join(distDir, 'index.html');
if (fs.existsSync(devOut)) {
  fs.copyFileSync(devOut, distIndex);
  fs.unlinkSync(devOut);
}

if (fs.existsSync(distIndex)) {
  fs.copyFileSync(distIndex, path.join(rootDir, 'index.html'));
}

// Sync `dist/assets-bundle` to root `assets-bundle` so GitHub Pages & static servers load root index.html cleanly
const distBundle = path.join(distDir, 'assets-bundle');
const rootBundle = path.join(rootDir, 'assets-bundle');
if (fs.existsSync(rootBundle)) {
  fs.rmSync(rootBundle, { recursive: true, force: true });
}
if (fs.existsSync(distBundle)) {
  fs.cpSync(distBundle, rootBundle, { recursive: true });
}

// Sync `assets` -> `dist/assets` so static project previews & resume PDFs stay current in `dist/`
const srcAssets = path.join(rootDir, 'assets');
const distAssets = path.join(distDir, 'assets');
if (fs.existsSync(srcAssets)) {
  fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
}

// Ensure .nojekyll exists for GitHub Pages
fs.writeFileSync(path.join(rootDir, '.nojekyll'), '');
console.log('Synced production bundle to dist/index.html, root index.html, and assets-bundle/.');
